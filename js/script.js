
        const outputScreen = document.getElementById("output");

        function display(num){
            outputScreen.value += num;
        }
        function Clear(){
            outputScreen.value="";
        }
        function Del(){
            outputScreen.value=outputScreen.value.slice(0,-1);
        }
        function Calculate(){
            outputScreen.value=eval(outputScreen.value);
        }
       