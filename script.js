function openfeatures() {
    let allElems = document.querySelectorAll('.elem')
    let fullElems = document.querySelectorAll('.fullelem')
    let backbtn = document.querySelectorAll('.fullelem .back')

    allElems.forEach(function (elem) {
        elem.addEventListener('click', function () {
            fullElems[elem.id].style.display = 'block'
        })
    })

    backbtn.forEach(function (back) {
        back.addEventListener('click', function () {
            fullElems[back.id].style.display = 'none'
        })
    })
}
openfeatures()

function todolist() {
    var currentTask = []

    if (localStorage.getItem('currentTask')) {
        currentTask = JSON.parse(localStorage.getItem('currentTask'))
    }
    else {
        console.log('Task list is Empty')
    }

    function renderTask() {
        let alltask = document.querySelector('.alltask')

        let sum = ''

        currentTask.forEach(function (elem, idx) {
            sum = sum + `<div class="task">
        <h5>${elem.task}<span class=${elem.imp}>imp</span></h5>
        <button id=${idx}>Mark as Completed</button>
        </div>`
        })

        alltask.innerHTML = sum

        localStorage.setItem('currentTask', JSON.stringify(currentTask))

        document.querySelectorAll('.task button').forEach(function (btn) {
            btn.addEventListener('click', function () {
                currentTask.splice(btn.id, 1)
                renderTask()
            })
        })
    }
    renderTask()

    let form = document.querySelector('.addtask form')
    let taskinput = document.querySelector('.addtask form #task-input')
    let taskdetailinput = document.querySelector('.addtask form textarea')
    let taskcheckbox = document.querySelector('.addtask form #check')

    form.addEventListener('submit', function (e) {
        e.preventDefault()
        currentTask.push(
            {
                task: taskinput.value,
                details: taskdetailinput.value,
                imp: taskcheckbox.checked
            }
        )
        renderTask()

        taskinput.value = ''
        taskdetailinput.value = ''
        taskcheckbox.checked = false
    })
}
todolist()

function dailyplanner() {

    let dayplannerdata = JSON.parse(localStorage.getItem('dayplannerdata')) || {}

    let dayplanner = document.querySelector('.day-planner')

    let hours = Array.from({ length: 18 }, (elem, idx) =>
        `${6 + idx}:00 - ${7 + idx}:00`
    )

    let wholedaysum = ''

    hours.forEach(function (elem, idx) {
        let saveddata = dayplannerdata[idx] || ''

        wholedaysum = wholedaysum + `<div class="day-planner-time">
                    <p>${elem}</p>
                    <input id=${idx} type="text" name="" placeholder="....." value=${saveddata}>
                </div>`
    })

    dayplanner.innerHTML = wholedaysum

    let dayplannerinput = dayplanner.querySelectorAll('.day-planner input')

    dayplannerinput.forEach(function (elem) {
        elem.addEventListener('input', function () {
            dayplannerdata[elem.id] = elem.value

            localStorage.setItem('dayplannerdata', JSON.stringify(dayplannerdata))
        })
    })
}
dailyplanner()

function motivationalquote() {
    let motivationalquote = document.querySelector('.motivation-2 h2')
    let motivationauthor = document.querySelector('.motivation-3 h2')

    async function fetchquote() {
        let response = await fetch('https://dummyjson.com/quotes/random')
        let data = await response.json()

        motivationalquote.innerHTML = data.quote
        motivationauthor.innerHTML = `— ${data.author}`
    }

    fetchquote()
}
motivationalquote()

function pomodorotimer() {
    let timer = document.querySelector('.pomo-timer h1')
    let startbtn = document.querySelector('.pomo-timer .start-timer')
    let pausebtn = document.querySelector('.pomo-timer .pause-timer')
    let resetbtn = document.querySelector('.pomo-timer .Reset-timer')
    let session = document.querySelector('.pomodoro-fullpage .session')

    let isworksession = true
    let timerInterval = null
    let totalsecond = 25 * 60

    function updatetimer() {
        let minutes = Math.floor(totalsecond / 60)
        let seconds = totalsecond % 60

        timer.innerHTML = `${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2', '0')}`

    }

    function starttimer() {
        clearInterval(timerInterval)

        if (isworksession) {
            timerInterval = setInterval(function () {
                if (totalsecond > 0) {
                    totalsecond--
                    updatetimer()
                }
                else {
                    isworksession = false
                    clearInterval(timerInterval)
                    timer.innerHTML = '05:00'
                    session.innerHTML = 'Take a break'
                    session.style.backgroundColor = 'var(--blue)'
                    totalsecond = 5 * 60
                }
            }, 1000)
        }
        else {
            timerInterval = setInterval(function () {
                if (totalsecond > 0) {
                    totalsecond--
                    updatetimer()
                }
                else {
                    isworksession = true
                    clearInterval(timerInterval)
                    timer.innerHTML = '25:00'
                    session.innerHTML = 'Work Session'
                    session.style.backgroundColor = 'var(--green)'
                    totalsecond = 25 * 60
                }
            }, 1000)
        }
    }

    function pausetimer() {
        clearInterval(timerInterval)
    }

    function resettimer() {
        totalsecond = 25 * 60
        clearInterval(timerInterval)
        updatetimer()
    }
    startbtn.addEventListener('click', starttimer)
    pausebtn.addEventListener('click', pausetimer)
    resetbtn.addEventListener('click', resettimer)
}
pomodorotimer()

function weather() {
    let city = 'Dehradun'
    let header1time = document.querySelector('.header1 h1')
    let header1date = document.querySelector('.header1 h2')
    let header2Temp = document.querySelector('.header2 h2')
    let header2condition = document.querySelector('.header2 h4')
    let precipitation = document.querySelector('.header2 precipitation')
    let humidity = document.querySelector('.header2 humidity')
    let wind = document.querySelector('.header2 wind')


    let data = null
    async function weatherapicall() {
        // Calls our own serverless function instead of weatherapi.com directly —
        // the real API key lives only in Vercel's environment variables, never in this file.
        let response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`)

        let data = await response.json()
        console.log(data)

        header2Temp.innerHTML = `${data.current.temp_c}°C`
        header2condition.innerHTML = `${data.current.condition.text}`
        wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`
        humidity.innerHTML = `Humidity: ${data.current.humidity}%`
        precipitation.innerHTML = `Precipitation: ${data.current.heatindex_c}%`
    }
    weatherapicall()

    function datetime() {
        const dayofweek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
        const monthFull = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

        let date = new Date()
        let daysofweek = dayofweek[date.getDay()]
        let hours = date.getHours()
        let minutes = date.getMinutes()
        let seconds = date.getSeconds()
        let taarik = date.getDate()
        let month = monthFull[date.getMonth()]
        let year = date.getFullYear()

        header1date.innerHTML = `${taarik} ${month}, ${year}`
        header1time.innerHTML = `${daysofweek}, ${String(hours).padStart('2', '0')}:${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2', '0')}`
    }

    setInterval(() => {
        datetime()
    }, 1000);

}
weather()