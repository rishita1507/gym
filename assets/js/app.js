const memberNameControl=document.getElementById("memberName")
const memberEmailControl=document.getElementById("memberEmail")
const memberContactControl=document.getElementById("memberContact")
const memberAgeControl=document.getElementById("memberAge")
const membershipPlanControl =document.getElementById("membershipPlan")
const joiningDateControl=document.getElementById("joiningDate")
const membershipFeeControl=document.getElementById("membershipFee")
const membershipStatusControl=document.getElementById("membershipStatus")
const addBtn =document.getElementById("addBtn")
const updateBtn=document.getElementById("updateBtn")
const memberContainer=document.getElementById("memberContainer")
const memberForm=document.getElementById("memberForm")




let members = [
    {
        memberId: 1,
        memberName: "Rahul Sharma",
        memberEmail: "rahul@gmail.com",
        memberContact: "9876543210",
        memberAge: 24,
        membershipPlan: "Monthly",
        membershipStatus: "Active",
        joiningDate: "2026-11-10",
        membershipFee: 1500
    },
    {
        memberId: 2,
        memberName: "Priya Patil",
        memberEmail: "priya@gmail.com",
        memberContact: "9876543211",
        memberAge: 22,
        membershipPlan: "Quarterly",
        membershipStatus: "Active",
        joiningDate: "2026-10-15",
        membershipFee: 4000
    },
    {
        memberId: 3,
        memberName: "Amit Verma",
        memberEmail: "amit@gmail.com",
        memberContact: "9876543212",
        memberAge: 28,
        membershipPlan: "Yearly",
        membershipStatus: "Expired",
        joiningDate: "2025-10-05",
        membershipFee: 12000
    },
    {
        memberId: 4,
        memberName: "Sneha Joshi",
        memberEmail: "sneha@gmail.com",
        memberContact: "9876543213",
        memberAge: 25,
        membershipPlan: "Half Yearly",
        membershipStatus: "Active",
        joiningDate: "2026-09-20",
        membershipFee: 7000
    },
    {
        memberId: 5,
        memberName: "Karan Singh",
        memberEmail: "karan@gmail.com",
        memberContact: "9876543214",
        memberAge: 30,
        membershipPlan: "Monthly",
        membershipStatus: "Expired",
        joiningDate: "2026-08-01",
        membershipFee: 1500
    }
];
if(localStorage.getItem('members')){
    members=JSON.parse(localStorage.getItem('members'))
}else{
    localStorage.setItem('members',JSON.stringify(members))
}
function onRead(members){
    let result='';

    members.forEach((ele,i)=>{
         result+=`<tr id="${ele.memberId}">
              <td>${i+1}</td>
              <td>${ele.memberName}</td>
              <td>${ele.memberEmail}</td>
              <td>${ele.memberContact}</td>
              <td>${ele.memberAge}</td>
              <td>${ele.membershipPlan}</td>
              <td>${ele.membershipStatus}</td>
              <td>${ele.joiningDate}</td>
              <td>${ele.membershipFee}</td>

              <td>
              <button class="edit-btn" data-id="${ele.memberId}" onclick="onEdit(this)">Edit</button>
              </td>
              <td>
                    <button class="delete-btn" data-id="${ele.memberId}" onclick="onRemove(this)">Delete</button>
                    </td>
                    </tr>


              `
    })

memberContainer.innerHTML=result

}
onRead(members)

// create
function onAdd(e){
    e.preventDefault()
    let obj={
        memberName:memberNameControl.value,
        memberEmail:memberEmailControl.value,
        memberContact:memberContactControl.value,
        memberAge: memberAgeControl.value,
        membershipPlan:membershipPlanControl.value,
        membershipStatus:membershipStatusControl.value,
        membershipFee:membershipFeeControl.value,
        joiningDate:joiningDateControl.value,
        memberId:crypto.randomUUID()
        
        
    }
    console.log(obj)
    members.push(obj)
    memberForm.reset()
    localStorage.setItem('members',JSON.stringify(members))
    onRead(members)
}
memberForm.addEventListener('submit',onAdd)


// Edit
function onEdit(eve){
    let Edit_Id=eve.getAttribute('data-id')
    console.log(Edit_Id)
    let Edit_Obj=members.find(e=>{
        return e.memberId == Edit_Id})
        console.log(Edit_Obj)
        memberNameControl.value=Edit_Obj.memberName;
        memberEmailControl.value=Edit_Obj.memberEmail;
        memberContactControl.value=Edit_Obj.memberContact;
        memberAgeControl.value=Edit_Obj.memberAge;
        membershipPlanControl.value=Edit_Obj.membershipPlan;
        membershipStatusControl.value=Edit_Obj.membershipStatus;
        membershipFeeControl.value=Edit_Obj.membershipFee;
        joiningDateControl.value=Edit_Obj.joiningDate

memberForm.setAttribute('edit-id',Edit_Id)
addBtn.classList.add('d-none')
updateBtn.classList.remove('d-none')
    
}


// update
function onupdate(){
    let update_Id=memberForm.getAttribute('edit-id')
    console.log(update_Id)

    let update_Obj={
        memberId:update_Id,
        memberName:memberNameControl.value,
        memberEmail:memberEmailControl.value,
        memberContact:memberContactControl.value,
        memberAge: memberAgeControl.value,
        membershipPlan:membershipPlanControl.value,
        membershipStatus:membershipStatusControl.value,
        membershipFee:membershipFeeControl.value,
        joiningDate:joiningDateControl.value,
    }
    
    let getIndex = members.findIndex(e=>{return e.memberId == update_Id})
        console.log(update_Obj)
       members[getIndex]=update_Obj
       memberForm.reset()
       addBtn.classList.remove('d-none')
       updateBtn.classList.add('d-none')
       memberForm.removeAttribute('edit-id')
       localStorage.setItem('members',JSON.stringify(members))
       onRead(members)


}
updateBtn.addEventListener("click",onupdate)


// Remove
function onRemove(ele){
    let getConfirm = confirm('Are you sure?')
    if(getConfirm){
        let REMOVE_ID=ele.getAttribute('data-id');
        let removeIndex=members.findIndex(m=> m.memberId == REMOVE_ID)
        members.splice(removeIndex,1)
        console.log(members)
        localStorage.setItem('members',JSON.stringify(members))
        onRead(members)
    }
}