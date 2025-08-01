import { useEffect, useRef, useState } from 'react';
import { Config } from '../constants';


export function useBinancePrice(limit = 20) {
  const [priceData, setPriceData] = useState([]);
  const lastPriceRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocket(Config.BINANCE_SOCKET_URL);

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      const newPrice = parseFloat(message.p).toFixed(2);

      if (newPrice === lastPriceRef.current) return;

      const timestamp = new Date(message.T).toLocaleTimeString();

      const priceItem = {
        key: `${message.T}`,
        price: newPrice,
        time: timestamp,
        isUp: lastPriceRef.current ? newPrice > lastPriceRef.current : true,
      };

      setPriceData((prev) => [priceItem, ...prev.slice(0, limit - 1)]);
      lastPriceRef.current = newPrice;
    };

    ws.onerror = (error) => {
      console.error('WebSocket Error:', error.message);
    };

    ws.onclose = () => {
      console.log('WebSocket closed');
    };

    return () => {
      ws.close();
    };
  }, [limit]);

  return priceData;
}
