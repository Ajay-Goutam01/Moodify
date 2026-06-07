const {Router} = require('express')
const authController = require('../controllers/auth.controller')
const authUser = require('../middlewares/auth.middleware')


const router = Router();

router.post('/register', authController.register);
router.post('/login', authController.login);

router.get('/getUser',authUser, authController.getUser);
router.get('/logout', authUser, authController.logout);


module.exports = router;