import { expect, test } from 'vitest';

import * as data from '../../test_data.ts';
import { Cluster, agnes } from '../index.ts';

test('size', () => {
  const clust = agnes(data.features1);

  expect(clust.size).toBe(10);

  const [child1, child2] = clust.children;

  expect(child1.size).toBe(5);
  expect(child2.size).toBe(5);
});

test('cut', () => {
  const clust = agnes(data.features1);

  expect(clust.cut(1.5)).toHaveLength(5);
});

test('group', () => {
  const clust = agnes(data.features1);
  const group = clust.group(8);

  expect(group.children).toHaveLength(8);
});

test('indices', () => {
  const clust = agnes(data.features1);
  const indices = clust.indices();

  expect(indices).toHaveLength(data.features1.length);
  expect(indices).toStrictEqual([6, 5, 9, 8, 7, 3, 1, 0, 4, 2]);
});

test('traverse, isLeaf and index', () => {
  const clust = agnes(data.features1);
  let other = 0;
  let leaves = 0;
  clust.traverse((cluster) => {
    if (cluster.isLeaf) {
      leaves++;

      // eslint-disable-next-line vitest/no-conditional-expect
      expect(cluster.index).toBeGreaterThan(-1);
    } else {
      other++;

      // eslint-disable-next-line vitest/no-conditional-expect
      expect(cluster.index).toBe(-1);
    }
  });

  expect(other).toBe(9);
  expect(leaves).toBe(10);
});

test('class access', () => {
  const clust = new Cluster();

  expect(clust.children).toStrictEqual([]);
});

test('group retains every leaf when more groups than samples are requested', () => {
  const clust = agnes([[0], [1], [2]]);
  const group = clust.group(4);

  expect(group.indices().toSorted((a, b) => a - b)).toStrictEqual([0, 1, 2]);
  expect(group.size).toBe(3);
});

test('group splits zero-height branches before leaves', () => {
  const group = agnes([[1], [1], [1], [1]]).group(4);

  expect(group.children).toHaveLength(4);
  expect(group.indices().toSorted((a, b) => a - b)).toStrictEqual([0, 1, 2, 3]);
});
