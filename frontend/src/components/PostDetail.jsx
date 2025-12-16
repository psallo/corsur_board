import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPost, deletePost } from '../api/posts';
import './PostDetail.css';

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const response = await getPost(id);
      if (response.success) {
        setPost(response.data);
      }
    } catch (error) {
      console.error('게시글을 불러오는데 실패했습니다:', error);
      alert('게시글을 불러오는데 실패했습니다.');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('정말 삭제하시겠습니까?')) {
      return;
    }

    try {
      const response = await deletePost(id);
      if (response.success) {
        alert('게시글이 삭제되었습니다.');
        navigate('/');
      }
    } catch (error) {
      console.error('게시글 삭제에 실패했습니다:', error);
      alert('게시글 삭제에 실패했습니다.');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('ko-KR');
  };

  if (loading) {
    return <div className="loading">로딩 중...</div>;
  }

  if (!post) {
    return <div>게시글을 찾을 수 없습니다.</div>;
  }

  return (
    <div className="post-detail-container">
      <div className="post-detail-header">
        <h1>{post.title}</h1>
        <div className="post-actions">
          <Link to={`/posts/${id}/edit`} className="btn btn-secondary">
            수정
          </Link>
          <button onClick={handleDelete} className="btn btn-danger">
            삭제
          </button>
          <Link to="/" className="btn btn-outline">
            목록
          </Link>
        </div>
      </div>

      <div className="post-meta">
        <span>작성자: {post.author}</span>
        <span>조회수: {post.views}</span>
        <span>작성일: {formatDate(post.created_at)}</span>
        {post.updated_at !== post.created_at && (
          <span>수정일: {formatDate(post.updated_at)}</span>
        )}
      </div>

      <div className="post-content">
        <pre>{post.content}</pre>
      </div>
    </div>
  );
}

export default PostDetail;

