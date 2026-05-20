import { useState } from 'react';

export default function AdminProducts() {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('soups');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); 

    const newDish = {
      title: title,
      price: Number(price),
      category: category,
      description: description,
      imageUrl: imageUrl
    };

    console.log('Данные готовы к отправке на бэкенд:', newDish);
    
    alert(`Блюдо "${title}" успешно создано! (пока в консоли)`);

    setTitle('');
    setPrice('');
    setDescription('');
    setImageUrl('');
  };

  return (
    <div className='menu'>
      <h1>Добавление нового блюда</h1>
      
      <form onSubmit={handleSubmit} className='form-menu'>
        
        <label>
          Название блюда:
          <input 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            required 
            className='menu-input'
          />
        </label>

        <label>
          Цена (руб.):
          <input 
            type="number" 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
            required 
            className='menu-input'
          />
        </label>

        <label>
          Категория:
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)} 
            className='menu-input'
          >
            <option value="soups">Супы</option>
            <option value="main-dishes">Горячие блюда</option>
            <option value="pancake">Блины и выпечка</option>
            <option value="salads">Салаты</option>
            <option value="drinks">Напитки</option>
          </select>
        </label>

        <label>
          Описание (состав):
          <textarea 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            rows="3" 
            className='menu-input'
          />
        </label>

        <label>
          Ссылка на картинку:
          <input 
            type="url" 
            value={imageUrl} 
            onChange={(e) => setImageUrl(e.target.value)} 
            placeholder="https://example.com"
            className='menu-input'
          />
        </label>

        <button 
          type="submit" 
          className='btn-menu'
        >
          Добавить блюдо в меню
        </button>

      </form>
    </div>
  );
}