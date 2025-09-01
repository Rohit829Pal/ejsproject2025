const User = require('./models/User');
const bcrypt = require('bcrypt');
async function makeAdmin() {
    try {
        let user = await User.findOne({ email: 'rp1234@gmail.com' });
        if (user) {
            console.log("user updated ....")
        } else {
            let user = new User();
            user.firstName = 'Rohit';
            user.lastName = 'Pal';
            user.email = 'rp1234@gmail.com';
            let encryptedPassword = bcrypt.hashSync('123456', 10);
            user.password = encryptedPassword;
            user.userType = 'Admin';
            await user.save();
            console.log('user saved Sucessfully...');
        }
    } catch (err) {
        console.log(err);
    }
}
module.exports = makeAdmin