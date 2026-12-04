const MEMBER = {
  name: '김토스',
  remainDays: 29,
  expireAt: '2026.12.31',
  points: 1000,
};

const MEMBERSHIPS = [
  { id: 'm1', name: '1개월 회원권', price: 70000 },
  { id: 'm3', name: '3개월 회원권', price: 180000 },
  { id: 'm6', name: '6개월 회원권', price: 330000 },
  { id: 'pt10', name: 'PT 10회', price: 500000 },
];

const CATALOG_ITEMS = [
  { id: 'knee', name: '무릎 보호대', price: 35000 },
  { id: 'chicken', name: '닭가슴살 10팩', price: 25000 },
  { id: 'omega', name: '오메가 3', price: 42000 },
  { id: 'bag', name: '보냉백', price: 18000 },
];

const findItem = (id) => MEMBERSHIPS.concat(CATALOG_ITEMS).find((item) => item.id === id);
