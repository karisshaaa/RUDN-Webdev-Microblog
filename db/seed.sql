INSERT INTO users (email, display_name) VALUES
  ('lena@example.com', 'Lena Petrova'),
  ('mikhail@example.com', 'Mikhail Orlov'),
  ('daria@example.com', 'Daria Volkova');

INSERT INTO posts (title, body, author_id) VALUES
  ('A small start', 'Today I put together the first version of my microblog.', 1),
  ('Notes from class', 'A few useful ideas from the backend lecture.', 2),
  ('Reading list', 'Three articles I want to come back to this weekend.', 3),
  ('Learning SQL joins', 'The examples make more sense after writing a query myself.', 1),
  ('A quiet afternoon', 'No big update, just enjoying a slower day.', 2);

INSERT INTO comments (post_id, body, author_id) VALUES
  (1, 'Looking forward to seeing where this goes.', 2),
  (1, 'Nice first update!', 3),
  (2, 'The join examples helped me too.', 1),
  (3, 'Thanks for sharing the list.', 2),
  (4, 'Practising with real data makes a difference.', 3);
