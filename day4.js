console.log(typeof +"1")
console.log("b"+"a"+ +"a"+"a")
console.log("1"+ +"1")

const apiResponse={
    data:[
        {
            id:1,
            name:"Aryan",
            isAdmin:false,
            hadUserManagementAccess:false  
        },
        {
            id:2,
            name:"Kumari",
            isAdmin:true,
            hadUserManagementAccess:false
        },
        {
            id:3,
            name:"Diya",
            isAdmin:true,
            hadUserManagementAccess:true
        },
    ],
    responseCode:200,
    responseMsg:"User fetched successfully"
};


const numbers=[1,2,3,4,5,5]

//const loopNumber=()=>{
//    numbers.map((num)=>{
//        if(num % 2 === 0) {
//        console.log(num);
//        };
//    });
// };

const loopNumber=() => {
    const findNumber=numbers
    .find((num)=> num % 2 == 0)

    
    const result=[findNumber].map((num) => (num*2));
    return result
};

console.log(loopNumber());

const loopNumberV2=()=>{
const result=numbers.filter((num)=>num!==5).map((num)=>num*3)

return result
}
console.log(loopNumberV2())