-- Update search function to use OR logic (match ANY keyword)
CREATE OR REPLACE FUNCTION search_posts(query TEXT)
RETURNS TABLE (
  id UUID, user_id UUID, title TEXT, description TEXT,
  category TEXT, contact_info TEXT, type TEXT,
  created_at TIMESTAMPTZ, updated_at TIMESTAMPTZ, rank REAL
) AS $$
BEGIN
  RETURN QUERY
  SELECT p.*, ts_rank(
    to_tsvector('english', p.title || ' ' || p.description || ' ' || p.category), 
    to_tsquery('english', replace(trim(query), ' ', ' | '))
  ) as rank
  FROM posts p
  WHERE to_tsvector('english', p.title || ' ' || p.description || ' ' || p.category) 
        @@ to_tsquery('english', replace(trim(query), ' ', ' | '))
  ORDER BY rank DESC;
END;
$$ LANGUAGE plpgsql;
