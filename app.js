// 환경 변수 불러오기
require('dotenv').config();

// 패키지 불러오기
const express = require('express');
const path = require('path');
const connectDB = require('./config/database');
//app 생성
const app = express();

//라우터 import
const userRouter = require('./router/userRouter');

//DB 연결
connectDB();

//뷰 엔진 설정
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, "views"));

// 미들웨어
app.use(express.static(path.join(__dirname, 'public'))); //정적파일
app.use(express.urlencoded({extended : true}));//form 데이터파싱


//라우터 등록
app.get('/', (req, res) => {
    res.render('index', {title : '메인페이지'});
});
app.use('/user', userRouter);

//서버 시작
app.listen(3000, ()=>{
    console.log(`3000번 포트에서 서버가 실행 중입니다`)
});
