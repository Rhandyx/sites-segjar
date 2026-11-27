import * as migration_20261126_221015_init_ptmarket from './20261126_221015_init_ptmarket';

export const migrations = [
  {
    up: migration_20261126_221015_init_ptmarket.up,
    down: migration_20261126_221015_init_ptmarket.down,
    name: '20261126_221015_init_ptmarket'
  },
];
