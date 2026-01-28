import React, { useState, useEffect } from 'react';
import { Card, Input, Button, List, Checkbox, message, Tooltip } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import styles from './index.less';

const TodoList: React.FC = () => {
  //  Khởi tạo danh sách
  const [todos, setTodos] = useState<{ id: number; text: string; done: boolean }[]>(() => {
    const duLieuCu = localStorage.getItem('danhSachViecCanLam');
    return duLieuCu ? JSON.parse(duLieuCu) : [];
  });

  const [noiDungNhap, setNoiDungNhap] = useState('');

  //  Tự động lưu vào LocalStorage mỗi khi danh sách thay đổi
  useEffect(() => {
    localStorage.setItem('danhSachViecCanLam', JSON.stringify(todos));
  }, [todos]);

  // CÁC CHỨC NĂNG 

  // Thêm mới
  const themViec = () => {
    if (!noiDungNhap.trim()) return message.warning('Nhập nội dung đi bạn ơi!');
    
    const viecMoi = {
      id: Date.now(),
      text: noiDungNhap,
      done: false,
    };
    
    setTodos([viecMoi, ...todos]);
    setNoiDungNhap(''); 
    message.success('Thêm thành công!');
  };

  // Xóa
  const xoaViec = (id: number) => {
    const danhSachMoi = todos.filter((item) => item.id !== id);
    setTodos(danhSachMoi);
    message.success('Đã xóa!');
  };

  // Sửa 
  const suaViec = (id: number, noiDungCu: string) => {
    const noiDungMoi = window.prompt('Sửa nội dung:', noiDungCu);
    
    if (noiDungMoi !== null && noiDungMoi.trim() !== '') {
      const danhSachMoi = todos.map((item) => 
        item.id === id ? { ...item, text: noiDungMoi } : item
      );
      setTodos(danhSachMoi);
      message.success('Đã sửa xong!');
    }
  };

  // Đánh dấu xong
  const doiTrangThai = (id: number) => {
    const danhSachMoi = todos.map((item) => 
      item.id === id ? { ...item, done: !item.done } : item
    );
    setTodos(danhSachMoi);
  };

  return (
    <Card title=" ToDo List Đơn Giản" className={styles.khungToanBo}>
      {/*  NHẬP  */}
      <div className={styles.khungNhap}>
        <Input 
          placeholder="Nhập việc cần làm..." 
          value={noiDungNhap}
          onChange={(e) => setNoiDungNhap(e.target.value)}
          onPressEnter={themViec}
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={themViec}>
          Thêm
        </Button>
      </div>

      {/* DANH SÁCH CÔNG VIỆC */}
      <List
        bordered
        dataSource={todos}
        renderItem={(item) => (
          <List.Item className={item.done ? styles.daXong : ''}>
       
            <div style={{ display: 'flex', alignItems: 'center', flex: 1, gap: 10 }}>
              <Checkbox checked={item.done} onChange={() => doiTrangThai(item.id)} />
              <span 
                className={styles.noiDungChu} 
                onClick={() => doiTrangThai(item.id)}
              >
                {item.text}
              </span>
            </div>

            {/* Nút sửa và xóa */}
            <div>
              <Tooltip title="Sửa">
                <Button 
                  type="text" 
                  icon={<EditOutlined style={{ color: 'blue' }} />} 
                  onClick={() => suaViec(item.id, item.text)} 
                />
              </Tooltip>
              <Tooltip title="Xóa">
                <Button 
                  type="text" 
                  danger 
                  icon={<DeleteOutlined />} 
                  onClick={() => xoaViec(item.id)} 
                />
              </Tooltip>
            </div>
          </List.Item>
        )}
      />
    </Card>
  );
};

export default TodoList;