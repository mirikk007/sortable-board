equal(Board.parse('[["A"],[],["B"]]'), [['A'], [], ['B']]);
fails(() => Board.parse('[[],[],[123]]'));
fails(() => Board.parse('{"x":1}'));
fails(() => Board.parse('[[],[],[" "]]'));
equal(stacks.length, 3);
equal(
  stacks.every((s) => !!Sortable.get(s)),
  true,
);
