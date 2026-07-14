// ===============================
// CSV Compass
// 기업 사회적 책임 전략 진단 시스템
// ===============================



const questions = [

    {
        text:
        "해결하려는 사회문제가 명확하게 정의되어 있습니까?",
        category:"problem"
    },


    {
        text:
        "사회공헌 활동은 경영자의 개인적 판단이 아니라 기업의 공식적인 의사결정 과정(이사회 등)을 통해 이루어지고 있습니까?",
        category:"responsibility"
    },


    {
        text:
        "사회공헌 활동이 단순 기부가 아니라 기업의 핵심 사업 전략과 연결되어 있습니까?",
        category:"integration"
    },


    {
        text:
        "사회문제 해결이 새로운 시장 개척, 원가 절감, 공급망 개선 등 기업 경쟁력 향상으로 이어지고 있습니까?",
        category:"competition"
    },


    {
        text:
        "사회성과와 재무성과를 함께 측정하고 관리하는 체계를 갖추고 있습니까?",
        category:"measurement"
    },


    {
        text:
        "정부 지원이나 외부 도움 없이도 지속 가능한 수익 구조를 가지고 있습니까?",
        category:"sustainability"
    }

];



// 현재 위치

let currentQuestion = 0;


// 점수 저장

let answers = [];




// 시작

function startTest(){


    document
    .getElementById("start-screen")
    .classList.remove("active");


    document
    .getElementById("quiz-screen")
    .classList.add("active");


    showQuestion();

}





// 질문 출력

function showQuestion(){


    let q = questions[currentQuestion];


    document
    .getElementById("question-number")
    .innerText =
    `질문 ${currentQuestion+1} / ${questions.length}`;



    document
    .getElementById("question")
    .innerText = q.text;



    document
    .getElementById("progress-bar")
    .style.width =
    `${((currentQuestion)/questions.length)*100}%`;



    document
    .getElementById("next-btn")
    .disabled = true;


}





// 답 선택

let selectedScore = null;


function selectAnswer(score){


    selectedScore = score;


    answers[currentQuestion]=score;



    document
    .getElementById("next-btn")
    .disabled=false;



}






// 다음 질문

function nextQuestion(){


    if(selectedScore===null)
        return;



    currentQuestion++;


    selectedScore=null;



    if(currentQuestion < questions.length){

        showQuestion();

    }

    else{

        showResult();

    }



}






// 결과 계산

function showResult(){



    document
    .getElementById("quiz-screen")
    .classList.remove("active");



    document
    .getElementById("result-screen")
    .classList.add("active");




    let total =
    answers.reduce(
        (a,b)=>a+b,
        0
    );



    document
    .getElementById("score")
    .innerText =
    total;



    let type;


    let description;


    let recommendation;




    /*
    
    점수 기준
    
    6~15:
    프리드먼형
    
    16~24:
    CSR형
    
    25~30:
    CSV형
    
    */


    if(total <=15){


        type =
        "주주가치 중심형 (Friedman Type)";


        description =
        `
        기업의 주요 목적을 경제적 성과와
        주주 이익 창출에 두는 유형입니다.
        
        프리드먼의 관점과 가까우며,
        법과 시장 질서 안에서 효율적인 경영을 강조합니다.
        `;



        recommendation =
        `
        사회적 가치를 별도의 활동으로만
        바라보기보다,

        기업의 핵심 역량과 연결할 수 있는
        새로운 사업 기회를 탐색하는 것이 필요합니다.
        `;


    }



    else if(total <=24){


        type =
        "CSR 중심형 (Carroll Type)";



        description =
        `
        경제적 책임을 기반으로
        윤리적 책임과 사회공헌 활동을
        함께 수행하는 유형입니다.

        캐롤의 CSR 피라미드와 가까운 형태입니다.
        `;



        recommendation =
        `
        단순한 기부와 사회공헌을 넘어,

        사회문제 해결이 제품 개발,
        서비스 혁신과 연결될 수 있는 방안을
        고민해볼 필요가 있습니다.
        `;


    }



    else{


        type =
        "CSV 중심형 (Porter Type)";



        description =
        `
        사회문제 해결 자체가
        기업 경쟁력과 수익 창출로 연결되는 유형입니다.

        포터와 크레이머의 CSV 개념과
        가장 가까운 형태입니다.
        `;



        recommendation =
        `
        사회성과 측정 지표를 강화하고,

        장기적으로 사회적 가치와
        재무성과를 함께 관리하는 체계를 구축하는 것이 좋습니다.
        `;


    }




    document
    .getElementById("result-type")
    .innerText =
    type;



    document
    .getElementById("result-description")
    .innerHTML =
    description;



    document
    .getElementById("recommendation")
    .innerHTML =
    recommendation;



    makeGraph();



}







// 그래프 생성

function makeGraph(){


    let categories=[

        "problem-bar",
        "business-bar",
        "sustain-bar",
        "social-bar"

    ];



    let values=[

        answers[0],
        answers[2],
        answers[5],
        answers[4]

    ];



    categories.forEach(

        (id,index)=>{


            document
            .getElementById(id)
            .style.width =
            `${values[index]*20}%`;


        }

    );


}
