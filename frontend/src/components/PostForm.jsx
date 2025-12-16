import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createPost, updatePost, getPost } from '../api/posts';
import './PostForm.css';

function PostForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      fetchPost();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEdit]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const response = await getPost(id);
      if (response.success) {
        setFormData({
          title: response.data.title,
          content: response.data.content,
          author: response.data.author,
        });
      }
    } catch (error) {
      console.error('게시글을 불러오는데 실패했습니다:', error);
      alert('게시글을 불러오는데 실패했습니다.');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert('제목을 입력해주세요.');
      return;
    }

    if (!formData.content.trim()) {
      alert('내용을 입력해주세요.');
      return;
    }

    try {
      setLoading(true);
      let response;
      if (isEdit) {
        response = await updatePost(id, {
          title: formData.title,
          content: formData.content,
        });
      } else {
        response = await createPost(formData);
      }

      if (response.success) {
        alert(isEdit ? '게시글이 수정되었습니다.' : '게시글이 작성되었습니다.');
        navigate(isEdit ? `/posts/${id}` : '/');
      }
    } catch (error) {
      console.error('게시글 저장에 실패했습니다:', error);
      alert('게시글 저장에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit) {
    return <div className="loading">로딩 중...</div>;
  }

  return (
    <div className="post-form-container">
      <h1>{isEdit ? '게시글 수정' : '게시글 작성'}</h1>
      <form onSubmit={handleSubmit}>
        {!isEdit && (
          <div className="form-group">
            <label htmlFor="author">작성자</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="작성자명 (선택사항)"
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="title">제목 *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="제목을 입력하세요"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">내용 *</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="내용을 입력하세요"
            rows="15"
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {isEdit ? '수정하기' : '작성하기'}
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => navigate(-1)}
          >
            취소
          </button>
        </div>
      </form>
    </div>
  );
}

export default PostForm;

