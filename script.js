 let toastBox = document.getElementById('toastBox');
 let sucessMsg = '<i class="fa-solid fa-circle-check"></i> successfully submitted;'
 let errorMsg = '<i class="fa-solid fa-xmark"></i> Please ix the error';
 let invalidMsg ='<i class="fa-solid fa-exclamation"></i> invalid input, check again';
        function showToast(msg){
           let toast = document. createElement('div');
           toast.classList.add('toast');
           toast.innerHTML = msg;
           toastBox.appendChild(toast);

           if(msg.includes('error')){
             toast.classList.add('error');
           }
           if(msg.includes('invalid')){
             toast.classList.add('invalid');
           }
           setInterval(()=>{
            toast.remove();
           },5000);

        }