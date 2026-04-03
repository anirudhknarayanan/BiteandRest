

const loadRooms = async (req,res)=>{
    try {
        res.render("user/rooms",{showHeader:true})
    } catch (error) {
        
    }
}
const roomDetails = async(req,res)=>{
    try {
        res.render("user/rooms-single")
    } catch (error) {
        
    }
}


export default {

loadRooms,
roomDetails

}
