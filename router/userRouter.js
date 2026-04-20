const express = require('express');
const router = express.Router();
const User = require('../models/User');
const {joinValidationRules, validate} = require('../middlewares/validationMiddleware')

//회원가입 페이지
router.get('/join', (req, res)=>{
    res.render('user/join', {
        errors : {}
});
});
//회원가입 처리
router.post('/join', joinValidationRules, validate, async (req, res)=> {
    if(req.validationErrors){

        return res.render('user/join', {
            errors : req.validationErrors
        });
    }//유효성 검사에 실패하면 다시 회원가입 페이지로 보내기

    try {
    const {email, password, name, address} = req.body;
    //회원 생성
    const newUser = new User({
        email,
        password,
        name,
        address

    });
    await newUser.save();
    console.log('회원가입 완료')
} catch (error) {
    console.error('가입 실패');

}

});

module.exports = router;