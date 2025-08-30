let score = JSON.parse(localStorage.getItem('score'))
    || {
    wins: 0,
    Loss: 0,
    Ties: 0
  };

      updateScoreElement();

        let isAutoPlaying = false;
        let intervalId;
        function autoplay(){
            if(!isAutoPlaying){
                intervalId = setInterval( ()=>{
                    const playerMove = pickComputerMove();
                    playGame(playerMove);
                }, 1000);
                isAutoPlaying = true; 


            }else{
            clearInterval(intervalId);
            isAutoPlaying = false;
            }
        }

      function playGame(playerMove){
        const compMove = pickComputerMove();

        let result = '';

        if(compMove === playerMove){
            result = 'You Tie';
        }else if (
            (compMove === 'Rock' && playerMove === 'Paper') ||
            (compMove === 'Paper' && playerMove === 'Scissor') ||
            (compMove === 'Scissor' && playerMove === 'Rock')
        ){
            result = 'You Win';
        }else{
            result = 'You Loss';
        }

        if(result === 'You Win'){
          score.wins += 1;
        }
        else if(result === 'You Loss'){
          score.Loss += 1;
        } 
        else {
          score.Ties +=1;
        }

        localStorage.setItem('score', JSON.stringify(score));

       // updateScoreElement();

        document.querySelector('.js-result')
          .innerHTML = `${result}`;

        document.querySelector('.js-moves')
          .innerHTML = `You Picled <img src="${playerMove}-emoji.png" class="moveIcon">. Computer picked <img src="${compMove}-emoji.png"  class="moveIcon">`;

       /* alert(`You picked ${playerMove}. Computer picked ${compMove}. You ${result}
        Wins: ${score.wins}, Losses: ${score.Loss}, Ties: ${score.Ties} `); */
        
      }

      function updateScoreElement(){
        document.querySelector('.js-score')
          .innerHTML = `Wins: ${score.wins}, Losses: ${score.Loss}, Ties: ${score.Ties}`
      }

      function pickComputerMove(){
        const randomNum = Math.random();

        let compMove = '';

        if(randomNum < 0.33){
          compMove ='Rock';
        }else if(randomNum < 0.66){
          compMove = 'Paper';
        }else{
          compMove = 'Scissor';
        }
        return compMove;
      }