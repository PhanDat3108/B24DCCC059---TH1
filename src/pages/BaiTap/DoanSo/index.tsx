import React, { useState } from 'react';
import { Card, Input, Button, Typography, message } from 'antd';
// Import file CSS (Less) vừa tạo
import styles from './index.less';

const { Text } = Typography;

const DoanSo: React.FC = () => {
  // STATE 
  const [secretNumber, setSecretNumber] = useState(Math.floor(Math.random() * 100) + 1);
  const [chosenNumber, setChosenNumber] = useState("");
  const [healthPoint, setHealPoint] = useState(10);
  const [result, setResult] = useState("Hãy nhập số và ấn Đoán");

  //LOGIC 
  const XuLyDoan = () => {
    const numberchose = parseInt(chosenNumber);
    
    // Kiểm tra nhập liệu
    if (isNaN(numberchose)) {
      message.error("Vui lòng nhập số hợp lệ!");
      return;
    }

    const remainHealth = healthPoint - 1;
    setHealPoint(remainHealth);

    // Kiểm tra kết quả
    if (numberchose === secretNumber) {
      setResult(" Đúng ùi! Chúc mừng bạn!");
      message.success("Chiến thắng!");
    } 
    else if (remainHealth === 0) {
      setResult(` Thua rồi! Số đúng là ${secretNumber}`);
      message.error("Hết lượt chơi!");
    }
    else if (numberchose > secretNumber) {
      setResult("Số bạn chọn quá lớn");
    } 
    else if (numberchose < secretNumber) {
      setResult("Số bạn chọn quá bé");
    }
    
    setChosenNumber("");
  };

  const ChoiLai = () => {
    setHealPoint(10);
    setSecretNumber(Math.floor(Math.random() * 100) + 1);
    setResult('Bắt đầu game mới nào!');
    setChosenNumber('');
  };

  // GIAO DIỆN (UI) 
  return (
   
    <Card title="Trò chơi đoán số" className={styles.cardContainer}>
      <div className={styles.gameWrapper}>
        
        {/* Ô hiển thị số mạng còn lại */}
        <div>
          <Text strong className={styles.textMang} style={{ color: healthPoint < 3 ? 'red' : 'green' }}>
              Số mạng còn lại: {healthPoint}
          </Text>
        </div>

        {/* nhập số và nút đoán */}
        <div className={styles.inputGroup}>
          <Input 
            placeholder="Nhập số..." 
            value={chosenNumber}
            onChange={(e) => setChosenNumber(e.target.value)}
            onPressEnter={XuLyDoan} 
            disabled={healthPoint === 0 || result.includes('Đúng ùi')}
          />
          <Button 
            type="primary" 
            onClick={XuLyDoan}
            disabled={healthPoint === 0 || result.includes('Đúng ùi')}
          >
            Đoán
          </Button>
        </div>

        {/* Ô hiển thị kết quả */}
        <div className={styles.resultBox} style={{ color: result.includes('Đúng ùi') ? 'green' : 'black' }}>
          {result}
        </div>

        {/* nút chơi lại */}
        {(healthPoint === 0 || result.includes('Đúng ùi')) && (
          <Button type="dashed" onClick={ChoiLai}>
              Chơi lại
          </Button>
        )}
      </div>
    </Card>
  );
};

export default DoanSo;