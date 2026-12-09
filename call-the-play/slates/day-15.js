/* Call the Play: Day 15 slate. See CLAUDE.md for the format. */
(window.CTP_SLATES = window.CTP_SLATES || {})[15] = [
    {id: "nhl-power-play-four-forwards", sport: "nhl", league: "NHL", title: "Who goes over the boards?", dur: 4.2, view: [-4,-6,89,106], good: 1, sit: ["P2 11:20","Blue 1 · Red 1","Blue power play"], to: [1,1], clip: {"url":"https://www.tsn.ca/a-look-at-the-nhl-s-shift-in-power-play-structure-1.930490","label":"Read the analysis: TSN"}, setup: "Tie game in the second period. Blue is attacking the net at the top when the referee's arm goes up.", caps: [[0,1.6,"Whistle! Red's #7 is called for tripping."],[1.6,4.3,"He skates to the penalty box. Blue gets two minutes with an extra skater."]], after: "Blue's coach picks his power play unit. Four forwards and one defenseman, or the classic three forwards and two defensemen?",
      actors: [
        {team: "a", n: "9", k: [[0,30,40],[4.2,28,37]]},
        {team: "a", n: "17", k: [[0,52,40],[4.2,56,36]]},
        {team: "a", n: "22", k: [[0,14,58],[4.2,15,55]]},
        {team: "a", n: "4", k: [[0,30,71],[4.2,31,69]]},
        {team: "a", n: "6", k: [[0,56,72],[4.2,57,70]]},
        {team: "b", n: "5", k: [[0,35,30],[4.2,36,28]]},
        {team: "b", n: "2", k: [[0,48,25],[4.2,49,24]]},
        {team: "b", n: "14", k: [[0,24,50],[4.2,25,48]]},
        {team: "b", n: "19", k: [[0,44,57],[4.2,45,54]]},
        {team: "b", n: "7", k: [[0,62,50],[1.2,62,50],[3.8,80,90]]},
        {team: "ref", n: "R", k: [[0,70,44],[1.6,70,44],[4.2,66,36]]},
        {team: "gk", n: "G", k: [[0,42.5,14.5],[4.2,42.5,14.8]]}
      ],
      ball: [[0,41,44],[4.2,41,44]],
      marks: [{t0: 0.2, t1: 1.6, type: "label", x: 44, y: 84, text: "WHISTLE!"},{t0: 1.6, t1: 9, type: "label", x: 38, y: 98, text: "2 MINUTES · TRIPPING"},{t0: 3.6, t1: 9, type: "ringAt", x: 80, y: 90}],
      options: ["4 forwards, 1 defenseman","3 forwards, 2 defensemen"], answer: 0, stamp: "FOUR FORWARDS",
      why: "Four forwards. A TSN analysis says the question has long been answered: the four-forward unit produced about 1.2 more goals per 60 minutes. By 2017-18, teams gave forwards close to 74% of their power play ice time.",
      law: "TSN · NHL power play structure analysis, 2017-18",
      twist: "A team whose talent is tilted toward its defensemen can still have a real reason to keep two back there."},

    {id: "mlb-stretch-double-two-outs", sport: "mlb", league: "MLB", title: "Stretch it?", dur: 5.4, view: [-20, -40, 220, 234], good: 1, sit: ["Bot 4th","Blue 2 · Red 2","2 outs · bases empty"], to: [0,0], clip: {"url":"https://sabr.org/journal/article/never-make-the-first-or-last-out-at-third-base-perhaps/","label":"Read the study: SABR"}, setup: "Tie game in the fourth. Blue is batting with two outs and nobody on base.", caps: [[0,2.6,"Two outs. Blue's #7 lines one into the right-center gap."],[2.6,5.5,"He rounds first and cruises toward second as the right fielder runs it down."]], after: "He has second base easily. The coach gives him about a 3 in 4 chance of beating the throw to third. Keep running?",
      actors: [
        {team: "a", n: "7", k: [[0,105,190],[0.9,105,190],[2.9,160,128,0,"lin"],[3.2,158,118],[5.4,111,75]]},
        {team: "b", n: "1", k: [[0,100,129.5],[5.4,96,134]]},
        {team: "b", n: "2", k: [[0,100,198],[5.4,100,196]]},
        {team: "b", n: "3", k: [[0,152,100],[5.4,150,102]]},
        {team: "b", n: "4", k: [[0,136,90],[0.9,136,90],[3.6,128,48],[5.4,128,48]]},
        {team: "b", n: "6", k: [[0,78,90],[0.9,78,90],[4,85,59],[5.4,86,59]]},
        {team: "b", n: "5", k: [[0,46,110],[5.4,47,112]]},
        {team: "b", n: "7", k: [[0,32,14],[5.4,48,8]]},
        {team: "b", n: "8", k: [[0,100,-12],[0.9,100,-12],[4.4,124,6]]},
        {team: "b", n: "9", k: [[0,168,14],[0.9,168,14],[4.4,149,1]]}
      ],
      ball: [[0,101,131,1],[0.8,101,186,1,"lin"],[2.6,138,22,0,"arc",14],[3.6,145,4,0,"lin"],[5.4,145,4,0]],
      marks: [{t0: 2.6, t1: 9, type: "label", x: 100, y: 216, text: "TWO OUTS · INTO THE GAP"},{t0: 4.2, t1: 9, type: "ringAt", x: 38, y: 126}],
      options: ["Go for third","Stop at second"], answer: 1, stamp: "STOP AT SECOND",
      why: "Stop. A SABR study of 2014 run expectancy found that with two outs, a runner on second must be safe 87.6% of the time for trying third to pay off. A 3 in 4 chance falls short. He is already in scoring position, and an out ends the inning.",
      law: "SABR Baseball Research Journal · Gantner, Spring 2016",
      twist: "With one out the break-even drops to 67.1%, so the same 3 in 4 chance says go."},

    {id: "mlb-send-runner-home-two-outs", sport: "mlb", league: "MLB", title: "Wave him home?", dur: 4.8, view: [-20, -40, 220, 234], good: 1, sit: ["Bot 6th","Blue 1 · Red 1","2 outs · man on 2nd"], to: [0,0], clip: {"url":"https://sabr.org/journal/article/never-make-the-first-or-last-out-at-third-base-perhaps/","label":"Read the study: SABR"}, setup: "A different game, tied in the sixth. Blue has #12 on second base with two outs.", caps: [[0,2.6,"Two outs. #30 grounds a single through the left side."],[2.6,4.9,"The left fielder charges and scoops it just as #12 reaches third."]], after: "The third base coach calls it a coin flip at the plate. Wave #12 home, or hold him at third?",
      actors: [
        {team: "a", n: "12", k: [[0,96,66],[0.9,94,68],[3.2,40,124,0,"lin"],[4.8,50,142]]},
        {team: "a", n: "30", k: [[0,105,190],[0.9,105,190],[3.4,160,128,0,"lin"],[4.8,160,120]]},
        {team: "b", n: "1", k: [[0,100,129.5],[4.8,104,134]]},
        {team: "b", n: "2", k: [[0,100,198],[4.8,99,194]]},
        {team: "b", n: "3", k: [[0,144,98],[4.8,143,99]]},
        {team: "b", n: "4", k: [[0,124,84],[4.8,112,72]]},
        {team: "b", n: "6", k: [[0,88,90],[4.8,86,92]]},
        {team: "b", n: "5", k: [[0,44,100],[4.8,46,103]]},
        {team: "b", n: "7", k: [[0,32,14],[0.9,32,14],[3,59,39]]},
        {team: "b", n: "8", k: [[0,100,-12],[0.9,100,-12],[4.8,84,8]]},
        {team: "b", n: "9", k: [[0,168,14],[4.8,160,20]]}
      ],
      ball: [[0,101,131,1],[0.8,101,186,1,"lin"],[2.6,62,42,0,"lin"],[4.8,62,42,0]],
      marks: [{t0: 2.6, t1: 9, type: "label", x: 100, y: 216, text: "TWO OUTS · COIN FLIP AT HOME"},{t0: 3.4, t1: 9, type: "ringAt", x: 100, y: 190}],
      options: ["Send him home","Hold him at third"], answer: 0, stamp: "SEND HIM",
      why: "Send him. The same SABR study put the two-out break-even for trying to score at just 36.8% with another runner on first. A coin flip clears that easily. Hold him, and Blue needs one more hit with two outs to bring him in.",
      law: "SABR Baseball Research Journal · Gantner, Spring 2016",
      twist: "With nobody out the break-even jumps to about 87%, and a coin flip becomes a bad bet."},

    {id: "pga-driver-or-three-wood-tight-hole", sport: "golf", hole: "albany-13", league: "PGA", title: "Driver or 3-wood?", dur: 4, view: [-63,0,323,440], good: 1, sit: ["Hole 13","Par 4","On the tee"], to: [0,0], clip: {"url":"https://www.golfmonthly.com/features/the-relative-safety-of-3-wood-off-the-tee-is-a-myth-and-i-can-prove-it","label":"Read the analysis: Golf Monthly"}, setup: "P, a 15-handicap golfer, is on the tee of a par 4 with waste areas down both sides. He just wants to find the fairway.", caps: [[0,2,"P tees up his ball and looks down the narrow fairway..."],[2,4.1,"He has the driver in one hand and the 3-wood in the other."]], after: "No water, no sharp bend, just a tight fairway. Hit the driver, or play it safe with the 3-wood?",
      actors: [
        {team: "a", n: "P", k: [[0,150,428],[2,118,408],[4,117,407]]}
      ],
      ball: [[0,130,400],[4,130,400]],
      marks: [{t0: 0, t1: 9, type: "label", x: 205, y: 404, text: "ON THE TEE"},{t0: 2, t1: 9, type: "label", x: 130, y: 262, text: "TIGHT FAIRWAY"}],
      options: ["Driver","3-wood"], answer: 0, stamp: "HIT DRIVER",
      why: "Driver. Shot Scope data in Golf Monthly shows golfers with a handicap of 15 or higher actually hit more fairways with driver than with 3-wood. The average amateur also hits driver 245 yards against 218 with the 3-wood, a 27-yard head start.",
      law: "Shot Scope data · Golf Monthly, July 2025",
      twist: "If danger or the shape of the hole sits right where a driver lands, the article says club down."},

    {id: "pga-par5-layup-number-or-closer", sport: "golf", hole: "albany-11", league: "PGA", title: "Lay up to a number?", dur: 4, view: [-63,0,323,440], good: 1, sit: ["Hole 11","Par 5 · 2nd shot","Fairway · can't reach"], to: [0,0], clip: {"url":"https://mygolfspy.com/news-opinion/the-par-5-lay-up-debate-is-over-we-have-the-data/","label":"Read the analysis: MyGolfSpy"}, setup: "P is in the fairway on a par 5, too far back to reach the green. There is nothing but open fairway ahead.", caps: [[0,2,"P walks up to his ball in the middle of the fairway..."],[2,4.1,"He loves a full wedge from 100 yards. A longer club would leave him about 60."]], after: "Lay back to his favorite 100-yard number, or hit it as close to the green as he can?",
      actors: [
        {team: "a", n: "P", k: [[0,140,262],[2,150,236],[4,149,233]]}
      ],
      ball: [[0,162,230.6],[4,162,230.6]],
      marks: [{t0: 0, t1: 9, type: "label", x: 215, y: 262, text: "IN THE FAIRWAY"},{t0: 2, t1: 9, type: "ringAt", x: 107.8, y: 121.4},{t0: 2, t1: 9, type: "ringAt", x: 107.6, y: 98.5},{t0: 2, t1: 9, type: "label", x: 205, y: 150, text: "100 YARDS OR 60?"}],
      options: ["Lay back to 100 yards","Get it up to 60 yards"], answer: 1, stamp: "GET CLOSER",
      why: "Get closer. Arccos data from 1.34 million par 5s found no magic lay-up number: laying back from 60 yards to 100 costs about 0.22 strokes. The rule is to lay up as close to the green as you can without bringing trouble into play.",
      law: "Arccos data · MyGolfSpy par 5 lay-up study",
      twist: "Stay in the short grass: fairway beats rough by 0.09 to 0.18 strokes at every distance."},

    {id: "pga-par3-one-more-club", sport: "golf", hole: {id: "albany-2", yds: 148}, league: "PGA", title: "Which iron?", dur: 4, view: [-63,0,323,440], good: 1, sit: ["Hole 2","Par 3 · 148 yards","On the tee"], to: [0,0], clip: {"url":"https://mygolfspy.com/news-opinion/youre-playing-par-3s-wrong-heres-what-the-data-says-to-do-instead/","label":"Read the analysis: MyGolfSpy"}, setup: "A par 3, 148 yards to the flag. P's very best 7-iron flies 155 yards, but his usual one goes about 140.", caps: [[0,2,"P checks the yardage: 148 to the flag..."],[2,4.1,"A perfect 7-iron gets there. A smooth 6-iron would carry about 150."]], after: "Full 7-iron and hope he catches it clean, or a smooth 6-iron?",
      actors: [
        {team: "a", n: "P", k: [[0,150,428],[2,118,408],[4,117,407]]}
      ],
      ball: [[0,130,400],[4,130,400]],
      marks: [{t0: 0, t1: 9, type: "label", x: 130, y: 200, text: "148 YARDS TO THE FLAG"},{t0: 2, t1: 9, type: "label", x: 130, y: 330, text: "BEST 7-IRON 155 · USUAL 140"}],
      options: ["Full 7-iron","Smooth 6-iron"], answer: 1, stamp: "TAKE MORE CLUB",
      why: "More club. Arccos data on 668,000 par 3s shows long misses never top 10% at any handicap level, while short misses run from about 1 in 5 for scratch golfers to nearly 1 in 2 for high handicaps. Golfers pick the club for their best shot.",
      law: "Arccos data · MyGolfSpy par 3 strategy study",
      twist: "Even scratch golfers average 0.21 over par on par 3s, so this is not only a beginner's mistake."}
];
