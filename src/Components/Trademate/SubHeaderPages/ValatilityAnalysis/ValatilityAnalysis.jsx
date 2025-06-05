import { Flex } from 'antd';
import React from 'react';
// import './ValatilityAnalysis.scss'; // Optional, if you have custom styles

const ValatilityAnalysis = () => {
  return (
    <Flex className="valatility-analysis" style={{ width: '100%' }}>
      <iframe
        title="Volatility Analysis"
        name="Volatility Analysis"
        src="https://component.autochartist.com/va/#/results?account_type=LIVE&broker_id=826&token=69e1c0ff09f3435c9d6978f7fef094ba&expire=1795989600&user=Alpha-Capital-Group&locale=en-GB&style=ds&chart_style=AAv_Fh0m______8gKjb_Fh0m______________________83yXb_i46T______-LjpP_AAAA____________B2v8____________AAAA_yBs__8kSiz______7M8AAAJTS9kIEhIOm1tAAZkL00veXkACiMsIyMwLjAwMDAABUFyaWFs_wAA________B2v8_4uOk_____8BAQH_SHax_2Sxiv__gEAAAAAAAAAAAAAAQCAAAABQaHR0cHM6Ly9icm9rZXJzbG9nb3MuYXV0b2NoYXJ0aXN0LmNvbS9jdXN0b20tY2hhcnRzL2FscGhhLWNhcGl0YWwtY2hhcnQtbG9nby5wbmc9zMzNAA1NaWRkbGUgQ2VudGVyP4AAAAAAAAAAAAAAABBhdXRvY2hhcnRpc3QuY29t_____wAAAAEAAAAAAf__gED__4BA__-AQP8AAAAAAAAAP4AAAD-AAAA_gAAAP4AAAD-AAAA_gAAAP4AAAD-AAAA_gAAAP4AAAD-AAAA_gAAAP4AAAAAAAAA_gAAAAAAAAAAAAAAAAAAKAAAACgAAAAAAAAAAAAAAAA4AAAAS"
        width="100%"
        height="100%"
        style={{
          border: 'none',
          minHeight: '80vh',
        }}
        loading="lazy"
        allowFullScreen
      ></iframe>
    </Flex>
  );
};

export default ValatilityAnalysis;
