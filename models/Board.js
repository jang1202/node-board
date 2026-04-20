const mongoose = require('mongoose');
const boardSchema = new mongoose.Schema(
    {
        tilte : {type: String, required: true},
        content : {type: String, required: true},
        author :  {type: mongoose.Schema.Types.ObjectId, required: true},
        //author: User 컬렉션 참조
        category : {
            type: String,
            enum: ['free', 'study', 'suggestion', 'counsel'],
            default : 'free',
            required : true
        }
        //enum: 열거형, 속성에 허용되는 값들을 제한


},{
    timestamps: true
}
);
const Board = mongoose.model('Board', boardSchema);
module.exports = Board;