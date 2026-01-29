





// // console.log('hello world');
// // console.log('hello world');
// // document.getElementById('paragraph').innerHTML = 'hello world';


// // let number1 ;
// // let number2 ;

// // number1 = 20;
// // number2= 70;

// // let sakil = number1 - number2 ;

// // console.log(sakil)

// // document.getElementById('sakil').innerHTML= sakil;






// function sum(){
//     let number1;
//     let number2;

//     number1 = document.getElementById('number1').value;
//     number2 = document.getElementById('number2').value;

//     let ching1 = parseFloat(number1);
//     let ching2 = parseFloat(number2);

//     // console.log('number1 = '+number1)
//     // console.log('number2 = '+number2)

//     let result = ching1+ ching2;
//     console.log(result);
//     document.getElementById('resultt').innerHTML='result='+result;
// }




// let mark = [98,34,57,78,67,87,-1];

// for (let i=0; i < mark.length;i++)

// if (mark [i] <0 || mark[i] >100){
//     console.log( 'You entered Wrong number = '+ mark[i])
// }
// else if(mark[i] >=80){
//     console.log(mark[i]+'A+')
// }
// else {
//     console.log('You are fail =  ' + mark[i])
// }

// function sum(number1,number2){
//     let number3 = number1;
//     let number4 = number2;

//     let result= number4*number3;
//     return result;
// }

//  let fault = sum(5,6);

//  console.log(fault)

// function sakil(){
//     let number3 = document.getElementById('number1').value;
//     let number4 = document.getElementById('number2').value;

//     let number5= parseFloat(number3)
//     let number6= parseFloat(number4)
//     let result = number5 / number6;
//     // return result;
//     console.log(result);
//     document.getElementById('chui').innerHTML=('result'+ result)
// }

// function sum(){
//     let number3;
//     let number4;
//     number3 = document.getElementById('number1').value;
//     number4 = document.getElementById('number2').value;

//     let result= number4+number3;
    
//     console.log(result);
// }


function sum(){
    let number3 = document.getElementById('number1').value;
    let number4 = document.getElementById('number2').value;

    let number5 = parseFloat(number3);
   let number6 = parseFloat(number4);

    let result = number5+number6;
    console.log(result)
    document.getElementById('vong').innerHTML= 'Your Result = '+ result;
}
