const mongoose = require('mongoose');
const argon2 = require('argon2');


const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true
    },password:{
        type:String,
        required:true,
    },role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    },bio:{
        type:String,
    },
    profilePicture:{
        type:String,
        default:""
    }

},{timestamps:true})

userSchema.pre('save',async function (next) { 
    if(this.isModified('password')){
        try{
            this.password = await argon2.hash(this.password);
        }catch(e){
            return next(e)
        }
    }
})

userSchema.methods.comparePassword = async function (candidatepassword) {
    try{
        return await argon2.verify(this.password,candidatepassword);
    }catch(e){
        throw console.error(e);
        
    }
}

//for search username we can create a index
userSchema.index({username:'text'});

const user = mongoose.model('User',userSchema);

module.exports = user