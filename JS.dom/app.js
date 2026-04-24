const litst = document.querySelectorAll('.liItem')
litst.forEach((iteam)=>{
    if(iteam.textContent === '8-sinf'){
        iteam.textContent += " ni tugallash arafasidamiz"
    }else{
        iteam.textContent += " ni tugallaganmiz"
    }

})