// Union Types
type Status = "pending" | "approved" | "rejected"

function setStatus(status: Status) : void{
   console.log((`Status set to: ${status}`))
}


setStatus("approved")


// intersection types 
interface Colorful {
   color: string
}

interface Circle {
   radius: number
}

type ColorfulCircle = Colorful & Circle

let myCircle: ColorfulCircle = {
   color: "red",
   radius: 20
}