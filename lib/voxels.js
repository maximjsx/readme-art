import { BadRequest } from './params.js';

const GLYPHS = {
  A: '01110 10001 10001 11111 10001 10001 10001', B: '11110 10001 10001 11110 10001 10001 11110',
  C: '01110 10001 10000 10000 10000 10001 01110', D: '11110 10001 10001 10001 10001 10001 11110',
  E: '11111 10000 10000 11110 10000 10000 11111', F: '11111 10000 10000 11110 10000 10000 10000',
  G: '01110 10001 10000 10111 10001 10001 01111', H: '10001 10001 10001 11111 10001 10001 10001',
  I: '01110 00100 00100 00100 00100 00100 01110', J: '00111 00010 00010 00010 00010 10010 01100',
  K: '10001 10010 10100 11000 10100 10010 10001', L: '10000 10000 10000 10000 10000 10000 11111',
  M: '10001 11011 10101 10101 10001 10001 10001', N: '10001 10001 11001 10101 10011 10001 10001',
  O: '01110 10001 10001 10001 10001 10001 01110', P: '11110 10001 10001 11110 10000 10000 10000',
  Q: '01110 10001 10001 10001 10101 10010 01101', R: '11110 10001 10001 11110 10100 10010 10001',
  S: '01111 10000 10000 01110 00001 00001 11110', T: '11111 00100 00100 00100 00100 00100 00100',
  U: '10001 10001 10001 10001 10001 10001 01110', V: '10001 10001 10001 10001 10001 01010 00100',
  W: '10001 10001 10001 10101 10101 10101 01010', X: '10001 10001 01010 00100 01010 10001 10001',
  Y: '10001 10001 01010 00100 00100 00100 00100', Z: '11111 00001 00010 00100 01000 10000 11111',
  0: '01110 10001 10011 10101 11001 10001 01110', 1: '00100 01100 00100 00100 00100 00100 01110',
  2: '01110 10001 00001 00010 00100 01000 11111', 3: '11111 00010 00100 00010 00001 10001 01110',
  4: '00010 00110 01010 10010 11111 00010 00010', 5: '11111 10000 11110 00001 00001 10001 01110',
  6: '00110 01000 10000 11110 10001 10001 01110', 7: '11111 00001 00010 00100 01000 01000 01000',
  8: '01110 10001 10001 01110 10001 10001 01110', 9: '01110 10001 10001 01111 00001 00010 01100',
  '-': '00000 00000 00000 11111 00000 00000 00000', '.': '00000 00000 00000 00000 00000 01100 01100',
  '!': '00100 00100 00100 00100 00100 00000 00100', ' ': '00000 00000 00000 00000 00000 00000 00000',
};

export class VoxelGrid {
  constructor(sizeX, sizeY, sizeZ) {
    this.size = [sizeX, sizeY, sizeZ];
    this.cells = new Uint8Array(sizeX * sizeY * sizeZ);
  }

  static fromText(text, depth) {
    const glyphs = [...text.toUpperCase()].map(char => {
      const glyph = GLYPHS[char];
      if (!glyph) {
        throw new BadRequest(`stl text supports A-Z, 0-9, space, "-", "." and "!", not "${char}"`);
      }
      return glyph.split(' ');
    });
    const grid = new VoxelGrid(glyphs.length * 6 - 1, 7, depth);
    glyphs.forEach((rows, index) => rows.forEach((row, line) => [...row].forEach((bit, column) => {
      for (let z = 0; z < depth && bit === '1'; z++) {
        grid.fill(index * 6 + column, 6 - line, z);
      }
    })));
    return grid;
  }

  // Layers go from the ground up, separated by "|". Rows inside a layer are separated by "/", "#" is a block.
  static fromLayers(source) {
    const layers = source.split('|').map(layer => layer.split('/'));
    const sizeX = Math.max(...layers.flat().map(row => row.length));
    const sizeY = Math.max(...layers.map(rows => rows.length));
    const grid = new VoxelGrid(sizeX, sizeY, layers.length);
    layers.forEach((rows, z) => rows.forEach((row, y) => [...row].forEach((cell, x) => {
      if (cell === '#') {
        grid.fill(x, sizeY - 1 - y, z);
      }
    })));
    return grid;
  }

  fill(x, y, z) {
    this.cells[x + this.size[0] * (y + this.size[1] * z)] = 1;
  }

  filled(position) {
    const [x, y, z] = position;
    const [sizeX, sizeY, sizeZ] = this.size;
    if (x < 0 || y < 0 || z < 0 || x >= sizeX || y >= sizeY || z >= sizeZ) {
      return false;
    }
    return this.cells[x + sizeX * (y + sizeY * z)] === 1;
  }

  // Greedy meshing: neighbouring faces that point the same way are merged into one rectangle.
  quads() {
    const quads = [];
    for (let axis = 0; axis < 3; axis++) {
      const u = (axis + 1) % 3;
      const v = (axis + 2) % 3;
      const width = this.size[u];
      const height = this.size[v];
      const mask = new Int8Array(width * height);
      const cursor = [0, 0, 0];

      for (cursor[axis] = -1; cursor[axis] < this.size[axis];) {
        let n = 0;
        for (cursor[v] = 0; cursor[v] < height; cursor[v]++) {
          for (cursor[u] = 0; cursor[u] < width; cursor[u]++) {
            const behind = this.filled(cursor);
            const ahead = this.filled(cursor.map((value, i) => i === axis ? value + 1 : value));
            mask[n++] = behind === ahead ? 0 : behind ? 1 : -1;
          }
        }
        cursor[axis]++;

        for (let j = 0; j < height; j++) {
          for (let i = 0; i < width;) {
            const facing = mask[i + j * width];
            if (!facing) {
              i++;
              continue;
            }
            let w = 1;
            while (i + w < width && mask[i + w + j * width] === facing) {
              w++;
            }
            let h = 1;
            grow: for (; j + h < height; h++) {
              for (let k = 0; k < w; k++) {
                if (mask[i + k + (j + h) * width] !== facing) {
                  break grow;
                }
              }
            }
            const corner = [...cursor];
            corner[u] = i;
            corner[v] = j;
            const alongU = [0, 0, 0];
            const alongV = [0, 0, 0];
            alongU[u] = w;
            alongV[v] = h;
            quads.push({ corner, alongU, alongV, axis, facing });
            for (let y = 0; y < h; y++) {
              mask.fill(0, i + (j + y) * width, i + w + (j + y) * width);
            }
            i += w;
          }
        }
      }
    }
    return quads;
  }

  toStl(name) {
    const add = (a, b) => a.map((value, i) => value + b[i]);
    const point = p => `vertex ${p[0]} ${p[1]} ${p[2]}`;
    const facets = [];
    for (const { corner, alongU, alongV, axis, facing } of this.quads()) {
      const normal = [0, 0, 0];
      normal[axis] = facing;
      const square = [corner, add(corner, alongU), add(add(corner, alongU), alongV), add(corner, alongV)];
      const ordered = facing > 0 ? square : [...square].reverse();
      for (const triangle of [[ordered[0], ordered[1], ordered[2]], [ordered[0], ordered[2], ordered[3]]]) {
        facets.push(`facet normal ${normal.join(' ')}\nouter loop\n${triangle.map(point).join('\n')}\nendloop\nendfacet`);
      }
    }
    return `solid ${name}\n${facets.join('\n')}\nendsolid ${name}\n`;
  }
}
