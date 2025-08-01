import fetchData from '../src/http.js';
import { getLevel } from '../src/user.js';

jest.mock('../src/http.js');

test('should return level info if response is ok', () => {
  fetchData.mockReturnValue({ status: 'ok', level: 5 });
  const result = getLevel(1);
  expect(result).toBe('Ваш текущий уровень: 5');
});

test('should return error message if response is not ok', () => {
  fetchData.mockReturnValue({ status: 'error' });
  const result = getLevel(2);
  expect(result).toBe('Информация об уровне временно недоступна');
});
