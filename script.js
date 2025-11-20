

function Palindrome() {
        let words = document.getElementById('words').value;
        


    for(let i = 0, j = words.length - 1; j>i; i++, j--) {
        


            if (words[i] == words[j]) {
                
                document.getElementById('result').innerHTML =  `${words} is a palindrome`;
              
            }
            else document.getElementById('result').innerHTML = `${words} is not a palindrome`;
            
            
        }
        }
    