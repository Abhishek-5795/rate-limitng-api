const { pool } = require('../config/db.config')

const rateLimiting = async(req, res) => {
    try {
        const userID = req.headers['userid']
        if(!userID) {
            return res.status(400).json({
                message: 'User Id is requried !'
            })
        }
        const ip = req.ip
    
        const userCountReq = await pool.query(`
            SELECT COUNT(*) FROM user_request WHERE user_id = $1 AND request_time > NOW() - INTERVAL '1 minute'`, [userID]);
            
        const userCount = parseInt(userCountReq.rows[0].count, 10);
    
        if(userCount >= 5) return res.status(429).json({
            message: 'User rate limit exceeded !'
        })
    
    
        //? checking ip count
    
        const ipCountRequest = await pool.query(`
            SELECT COUNT(*) FROM ip_request WHERE ip = $1 AND request_time > NOW() - INTERVAL '1 minute'`, [ip]);
    
        const ipCount = parseInt(ipCountRequest.rows[0].count, 10)
    
        if(ipCount >= 20) return res.status(429).json({
            message: 'IP rate limit exceeded !'
        })
            
    
    
        await pool.query('INSERT INTO user_request (user_id, request_time) VALUES ($1, NOW())', [userID])
    
        await pool.query('INSERT INTO ip_request (ip, request_time) VALUES ($1, NOW())', [ip])
    
    
        return res.status(200).json({
            message: 'Request have been successfully processed !'
        })
    } catch (error) {
        console.error('got error in fetchign user and ip data from db', error);
        res.status(500).json({
            message: "internal server error"
        })
    }
}

module.exports = {
    rateLimiting
}