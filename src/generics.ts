function identity(value: any) : any {
   return value
}

function Gidentity<T>(value: T): T {
   return value
}

let ans = Gidentity("Hello")
let ans2 = Gidentity(100)

// GENERICS WITH INTERFACES

interface ApiResponse<T>{
   data: T
   success: boolean
}

type WUser = { name: string }

const response: ApiResponse<User> = {
   data: { name: "Sakthi" },
  success: true
}