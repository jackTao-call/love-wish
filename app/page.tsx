'use client';

import { useState, useEffect } from 'react';
import { Plus, Heart, Check, MapPin, Utensils, Film, Home, Trash2 } from 'lucide-react';
import type { Wish, User } from '../types';

// 模拟数据
const initialWishes: Wish[] = [
  {
    id: '1', 
    content: '周末去郊外看星星',
    category: 'travel',
    status: 'pending',
    createdBy: 'user2',
    createdAt: new Date(),
  }
];

const users: User[] = [
  { id: 'user1', name: '小姜' },
  { id: 'user2', name: '小陶' }
];

export default function LoveWish() {
  const [wishes, setWishes] = useState<Wish[]>(initialWishes);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newWish, setNewWish] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Wish['category']>('other');
  const [currentUser, setCurrentUser] = useState<User['id']>('user1');

  // 从 localStorage 加载数据
  useEffect(() => {
    const saved = localStorage.getItem('love-wishes');
    if (saved) {
      const parsedWishes = JSON.parse(saved).map((wish: any) => ({
        ...wish,
        createdAt: new Date(wish.createdAt),
        completedAt: wish.completedAt ? new Date(wish.completedAt) : undefined
      }));
      setWishes(parsedWishes);
    }
  }, []);

  // 保存到 localStorage
  useEffect(() => {
    localStorage.setItem('love-wishes', JSON.stringify(wishes));
  }, [wishes]);

  const addWish = () => {
    if (!newWish.trim()) return;

    const wish: Wish = {
      id: Date.now().toString(),
      content: newWish,
      category: selectedCategory,
      status: 'pending',
      createdBy: currentUser,
      createdAt: new Date(),
    };

    setWishes([wish, ...wishes]);
    setNewWish('');
    setShowAddForm(false);
  };

  const toggleWishStatus = (id: string) => {
    setWishes(wishes.map(wish => 
      wish.id === id 
        ? {
            ...wish,
            status: wish.status === 'pending' ? 'completed' : 'pending',
            completedAt: wish.status === 'pending' ? new Date() : undefined
          }
        : wish
    ));
  };

  const deleteWish = (id: string) => {
    setWishes(wishes.filter(wish => wish.id !== id));
  };

  const getCategoryIcon = (category: Wish['category']) => {
    const icons = {
      food: <Utensils size={16} />,
      travel: <MapPin size={16} />,
      movie: <Film size={16} />,
      home: <Home size={16} />,
      other: <Heart size={16} />
    };
    return icons[category];
  };

  const pendingWishes = wishes.filter(w => w.status === 'pending');
  const completedWishes = wishes.filter(w => w.status === 'completed');

  return (
    <div className="min-h-screen bg-pink-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 头部 */}
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="text-pink-500" size={32} />
            <h1 className="text-3xl font-bold text-gray-800">我们的愿望清单</h1>
          </div>
          
          {/* 用户切换 */}
          <div className="flex gap-4 justify-center mb-6">
            {users.map(user => (
              <button
                key={user.id}
                onClick={() => setCurrentUser(user.id)}
                className={`px-4 py-2 rounded-full transition-colors ${
                  currentUser === user.id
                    ? 'bg-pink-500 text-white'
                    : 'bg-white text-gray-600 border border-pink-200'
                }`}
              >
                {user.name}
              </button>
            ))}
          </div>
        </header>

        {/* 添加愿望按钮 */}
        <div className="text-center mb-6">
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-pink-500 text-white px-6 py-3 rounded-full flex items-center gap-2 mx-auto hover:bg-pink-600 transition-colors"
          >
            <Plus size={20} />
            添加新愿望
          </button>
        </div>

        {/* 添加愿望表单 */}
        {showAddForm && (
          <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg">
            <h3 className="text-lg font-semibold mb-4">添加新愿望</h3>
            <textarea
              value={newWish}
              onChange={(e) => setNewWish(e.target.value)}
              placeholder="写下你想和TA一起做的事..."
              className="w-full p-3 border border-gray-200 rounded-lg mb-4 resize-none"
              rows={3}
            />
            
            <div className="flex gap-2 mb-4 flex-wrap">
              {(['food', 'travel', 'movie', 'home', 'other'] as const).map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-full text-sm ${
                    selectedCategory === category
                      ? 'bg-pink-100 text-pink-700 border border-pink-300'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {getCategoryIcon(category)}
                  {{
                    food: '美食',
                    travel: '旅行', 
                    movie: '影音',
                    home: '居家',
                    other: '其他'
                  }[category]}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={addWish}
                className="bg-pink-500 text-white px-4 py-2 rounded-lg flex-1 hover:bg-pink-600"
              >
                添加愿望
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
              >
                取消
              </button>
            </div>
          </div>
        )}

        {/* 愿望列表 */}
        <div className="space-y-6">
          {/* 待完成 */}
          {pendingWishes.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold mb-4 text-gray-800">待完成 ({pendingWishes.length})</h2>
              <div className="space-y-3">
                {pendingWishes.map(wish => (
                  <WishCard
                    key={wish.id}
                    wish={wish}
                    onToggleStatus={toggleWishStatus}
                    onDelete={deleteWish}
                    users={users}
                  />
                ))}
              </div>
            </section>
          )}

          {/* 已完成 */}
          {completedWishes.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold mb-4 text-gray-600">已完成 ({completedWishes.length})</h2>
              <div className="space-y-3 opacity-60">
                {completedWishes.map(wish => (
                  <WishCard
                    key={wish.id}
                    wish={wish}
                    onToggleStatus={toggleWishStatus}
                    onDelete={deleteWish}
                    users={users}
                  />
                ))}
              </div>
            </section>
          )}
        </div>

        {wishes.length === 0 && (
          <div className="text-center text-gray-500 mt-16">
            <Heart size={48} className="mx-auto mb-4 opacity-20" />
            <p>还没有愿望，快添加第一个吧！</p>
          </div>
        )}
      </div>
    </div>
  );
}

// 愿望卡片组件
function WishCard({ 
  wish, 
  onToggleStatus, 
  onDelete, 
  users 
}: { 
  wish: Wish;
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
  users: User[];
}) {
  const creator = users.find(u => u.id === wish.createdBy);
  const getCategoryIcon = (category: Wish['category']) => {
    const icons = {
      food: <Utensils size={16} />,
      travel: <MapPin size={16} />,
      movie: <Film size={16} />,
      home: <Home size={16} />,
      other: <Heart size={16} />
    };
    return icons[category];
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
              wish.category === 'food' ? 'bg-orange-100 text-orange-700' :
              wish.category === 'travel' ? 'bg-blue-100 text-blue-700' :
              wish.category === 'movie' ? 'bg-purple-100 text-purple-700' :
              wish.category === 'home' ? 'bg-green-100 text-green-700' :
              'bg-pink-100 text-pink-700'
            }`}>
              {getCategoryIcon(wish.category)}
              {{
                food: '美食',
                travel: '旅行',
                movie: '影音', 
                home: '居家',
                other: '其他'
              }[wish.category]}
            </span>
            <span className="text-xs text-gray-500">
              {creator?.name} · {new Date(wish.createdAt).toLocaleDateString()}
            </span>
          </div>
          <p className={`text-gray-800 ${wish.status === 'completed' ? 'line-through' : ''}`}>
            {wish.content}
          </p>
        </div>
        
        <div className="flex items-center gap-1 ml-4">
          <button
            onClick={() => onToggleStatus(wish.id)}
            className={`p-2 rounded-lg ${
              wish.status === 'completed' 
                ? 'text-green-500 hover:bg-green-50' 
                : 'text-gray-400 hover:bg-gray-50'
            }`}
            title={wish.status === 'completed' ? '标记为未完成' : '标记为已完成'}
          >
            <Check size={20} />
          </button>
          <button
            onClick={() => onDelete(wish.id)}
            className="p-2 rounded-lg text-red-400 hover:bg-red-50 hover:text-red-500 transition-colors"
            title="删除愿望"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}