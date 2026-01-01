function answerByBigPrompt() {
  document.getElementById("lastAnswer").value="";
  const prompt = document.getElementById("prompt").value;
  const model = document.getElementById("model").value;
  const search = document.getElementById("search").value;
  const country = document.getElementById("country").value;
  const city = document.getElementById("city").value;
  const region = document.getElementById("region").value;

  if(prompt.length > 0) {
    const loadingOverlay = document.getElementById("loadingOverlay");
	  loadingOverlay.style.display = 'flex';
    $.post('/update', JSON.stringify({"prompts": [prompt], "keywords": [], "model": model, "prefix": '', "suffix": '', "search": search, "country": country, "city": city, "region": region}), function(result) {
      if (result == "Signout") { window.location.href = "/signout"} else {
        const currentDate = new Date();
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth() + 1;
        const dayOfMonth = currentDate.getDate();

        const promptDate = dayOfMonth + "-" + month + "-" + year;

        //const jsonResult = JSON.parse(result)
        $.post('/answer', result, function(answer) {
          if (answer == "Signout") { window.location.href = "/signout"} else {
            const jsonAnswer = JSON.parse(answer);
            for(answerByPrompt of jsonAnswer) {
              let jsonResult = JSON.parse(answerByPrompt[2]);
              const outLen = jsonResult.output.length;
              if (jsonResult?.output[outLen-1]?.content[0]?.text) {
                document.getElementById("lastAnswer").value=jsonResult.output[outLen-1].content[0].text;
              }
            }
            loadingOverlay.style.display = 'none';
          }
        });
      }

    });
  }
}

function copyText() {
  const copyText = document.getElementById("lastAnswer");
  copyText.select(); 
  copyText.setSelectionRange(0, 99999);
  navigator.clipboard.writeText(copyText.value);
}

let emojiIndex = 0;
const setOfPrompts = new Set();

function gen2tab() {
  let oldPromptLen = 0;
  const prompts = document.getElementById("lastAnswer").value.split('\n');
  const cat = '🐀🐁🐂🐃🐄🐅🐆🐇🐈🐉🐊🐋🐍🐎🐏🐑🐒🐓🐔🐕🐖🐗🐘🐙🐚🐛🐜🐝🐞🐟🐠🐡🐢🐣🐤🐥🐦🐧🐨🐩🐪🐫🐬🐭🐮🐯🐰🐱🐲🐳🐴🐵🐶🐷🐸🐹🐺🐻🐼🐽🐾🐿👀👁👂👃👄👅👆👇👈👉👊👋👌👍👎👏👐👑👒👓👔👕👖👗👘👙👚👛👜👝👞👟👠👡👢👣👤👥👦👧👨👩👪👫👬👭👮👯👰👱👲👳👴👵👶👷👸👹👺👻👼👽👾👿💀💁💂💃💄💅💆💇💉💊💋💌💍💎💏💐💑💒💓💔💕💖💗💘💙💚💛💜💝💞💟💠💡💢💣💤💥💦💧💨💩💪💫💬💭💮💯💰💱💲💳💴💵💶💷💸💹💺💻💼💽💾💿📀📁📂📃📄📅📆📇📈📉📊📋📌📍📎📏📐📑📒📓📔📕📖📗📘📙📚📛📜📝📞📟📠📡📢📣📤📥📦📧📨📩📪📫📬📭📮📯📰📱📲📳📴📵📶📷📸📹📺📻📼📽📿🔀🔁🔂🔃🔄🔅🔆🔇🔈🔉🔊🔋🔌🔍🔎🔏🔐🔑🔒🔓🔔🔕🔖🔗🔘🔙🔚🔛🔜🔝🔞🔟🔠🔡🔢🔣🔤🔥🔦🔧🔨🔩🔪🔫🔬🔭🔮🔯🔰🔱🔲🔳🔴🔵🔶🔷🔸🔹🔺🔻🔼😀😁😂😃😄😅😆😇😈😉😊😋😌😍😎😏😐😑😒😓😔😕😖😗😘😙😚😛😜😝😞😟😠😡😢😣😤😥😦😧😨😩😪😫😬😭😮😯😰😱😲😳😴😵😶😷😸😹😺😻😼😽😾😿🙀🙁🙂🙃🙄🙅🙆🙇🙈🙉🙊🙋🙌🙍🙎🙏🚀🚁🚂🚃🚄🚅🚆🚇🚈🚉🚊🚋🚌🚍🚎🚏🚐🚑🚒🚓🚔🚕🚖🚗🚘🚙🚚🚛🚜🚝🚞🚟🚠🚡🚢🚣🚤🚥🚦🚧🚨🚩🚪🚫🚬🚭🚮🚯🚰🚱🚲🚳🚴🚵🚶🚷🚸🚹🚺🚻🚼🚽🚾🚿🛀🛁🛂🛃🛄🛅🌁🌂🌃🌄🌅🌆🌇🌈🌉🌊🌋🌌🌍🌎🌏🌐🌑🌒🌓🌔🌕🌖🌗🌘🌙🌚🌛🌜🌝🌞🌟🌠🌡🌤🌥🌦🌧🌨🌩🌪🌫🌬🌭🌮🌯🌰🌱🌲🌳🌴🌵🌶🌷🌸🌹🌺🌻🌼🌽🌾🌿🍀🍁🍂🍃🍄🍅🍆🍇🍈🍉🍊🍋🍌🍍🍎🍏🍐🍑🍒🍓🍔🍕🍖🍗🍘🍙🍚🍛🍜🍝🍞🍟🍠🍡🍢🍣🍤🍥🍦🍧🍨🍩🍪🍫🍬🍭🍮🍯🍰🍱🍲🍳🍴🍵🍶🍷🍸🍹🍺🍻🍼🍽🍾🍿🎀🎁🎂🎃🎄🎅🎆🎇🎈🎉🎊🎋🎌🎍🎎🎏🎐🎑🎒🎓🎞🎟🎠🎡🎢🎣🎤🎥🎦🎧🎨🎩🎪🎫🎬🎭🎮🎯🎰🎱🎲🎳🎴🎵🎶🎷🎸🎹🎺🎻🎼🎽🎾🎿🏀🏁🏂🏃🏄🏅🏆🏇🏈🏉🏊🏋🏌🏍🏎🏏🏐🏑🏒🏓🏔🏕🏖🏗🏘🏙🏚🏛🏜🏝🏞🏟🏠🏡🏢🏣🏤🏥🏦🏧🏨🏩🏪🏫🏬🏭🏮🏯🏷🏸🏹🏺🏻🏼🏽🏾🏿';
  for(prompt of prompts) {
    if(!setOfPrompts.has(prompt)) {
      if(prompt.length == 0 && emojiIndex < cat.length){
        if (oldPromptLen > 0) {
          emojiIndex +=1;
        }
        oldPromptLen = 0;
        continue;
      }
      setOfPrompts.add(prompt)
      oldPromptLen = prompt.length;
      emptyTD = document.getElementById("trHeadOfResult").innerHTML.toString().split("</th>").length-4;
      let addedTD = "";
      for(let i = 0; i < emptyTD; i++) {
        addedTD += "<td></td>";
      }
      document.getElementById("result").innerHTML += "<tr><td><a href='#' onclick='this.parentNode.parentNode.remove(); return false;'>❌</a></td><td class='minimal-width'>" + [...cat][emojiIndex] + "</td><td class='prompt'>" + prompt + "</td>" + addedTD + "</tr>";
    }
  }
}

function letsgo() {
  const loadingOverlay = document.getElementById("loadingOverlay");
  loadingOverlay.style.display = 'flex';

  const model = document.getElementById("model").value;
  const search = document.getElementById("search").value;
  const country = document.getElementById("country").value;
  const city = document.getElementById("city").value;
  const region = document.getElementById("region").value;

  const prompts = document.getElementsByClassName('prompt');
  const keywords = document.getElementsByClassName('keyword');
  const prefix = document.getElementById('prefix').value;
  const suffix = document.getElementById('suffix').value;

  const setOfPromptsTexts = new Set();
  const setOfKeywordsTexts = new Set();
  const mapOfFounds = new Map();

  for(item of prompts) {
    let prompt = item.textContent;
    if(prompt.length > 0) {
      setOfPromptsTexts.add(prompt);
    }
  }

  for(item of keywords) {
    let keyword = item.textContent;
    if(keyword.length > 0) {
      setOfKeywordsTexts.add(keyword);
    }
  }

  $.post('/update', JSON.stringify({"prompts": [...setOfPromptsTexts], "keywords": [...setOfKeywordsTexts], "model": model, "prefix": prefix, "suffix": suffix, "search": search, "country": country, "city": city, "region": region}), function(result) {
    if (result == "Signout") { window.location.href = "/signout"} else {
      const currentDate = new Date();
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth() + 1;
      const dayOfMonth = currentDate.getDate();

      const promptDate = dayOfMonth + "-" + month + "-" + year;

      //const jsonResult = JSON.parse(result)
      $.post('/answer', result, function(answer) {
        if (answer == "Signout") { window.location.href = "/signout"} else {
          const jsonAnswer = JSON.parse(answer);
          for(answerByPrompt of jsonAnswer) {
            mapOfFounds.set(answerByPrompt[0], "");
            let jsonResult = JSON.parse(answerByPrompt[2]);
            let links = "";
            const outLen = jsonResult.output.length;
            if (jsonResult?.output[outLen-1]?.content[0]?.text) {
              const lines = jsonResult?.output[outLen-1]?.content[0]?.text.split('\n');
              let foundIndex = 0;
              for(line of lines){
                if(line.length > 0){
                  foundIndex += 1;
                }
                for(keyword of keywords){
                  if(line.toLowerCase().includes(keyword.textContent.toLowerCase())){
                    mapOfFounds.set(answerByPrompt[0], mapOfFounds.get(answerByPrompt[0]) + foundIndex + ",")
                  }
                }
              }
              document.getElementById("lastAnswer").value=jsonResult.output[outLen-1].content[0].text;
              if(mapOfFounds.get(answerByPrompt[0]).length === 0) {
                mapOfFounds.set(answerByPrompt[0], "♾️");
              }

              //document.getElementById(answerByPrompt[0]).parentNode.innerHTML += "<td class='" + promptDate + "'>" + mapOfFounds.get(answerByPrompt[0]).replace(/,$/, ''); + "</td>";
            }
          }
          for(item of prompts) {
            let prompt = item.textContent;
            if(prompt.length > 0 ) {
              item.parentNode.innerHTML += "<td class='" + promptDate + "'>" + mapOfFounds.get(prompt).replace(/,$/, ''); + "</td>";
            }
          }
          document.getElementById('trHeadOfResult').innerHTML += "<th class='" + promptDate + "'>" + promptDate + "</th>";
          loadingOverlay.style.display = 'none';
        }
      });
    }
  });

/*
  for(item of prompts) {
    let prompt = item.textContent;
    if(prompt.length > 0) {
      mapOfFounds.set(prompt, "");
      const loadingOverlay = document.getElementById("loadingOverlay");
      loadingOverlay.style.display = 'flex';
      $.post('/update', JSON.stringify({"model": model, "prompt": prefix + " " + prompt + " " + suffix, "search": search, "country": country, "city": city, "region": region}), function(result) {
        if (result == "Signout") { window.location.href = "/signout"} else {
          const jsonResult = JSON.parse(result)
          let links = "";
          const outLen = jsonResult.output.length;
          if (jsonResult?.output[outLen-1]?.content[0]?.text) {
            const lines = jsonResult?.output[outLen-1]?.content[0]?.text.split('\n');
            let foundIndex = 0;
            for(line of lines){
              if(line.length > 0){
                foundIndex += 1;
              }
              for(keyword of keywords){
                if(line.toLowerCase().includes(keyword.textContent.toLowerCase())){
                  mapOfFounds.set(prompt, mapOfFounds.get(prompt) + foundIndex + ",")
                }
              }
            }
            console.log(jsonResult.output[outLen-1].content[0].text);
            document.getElementById("lastAnswer").value=jsonResult.output[outLen-1].content[0].text;
            if(mapOfFounds.get(prompt).length === 0) {
              mapOfFounds.set(prompt, "♾️");
            }
            console.log("-----");
            console.log(item);

            item.parentNode.innerHTML += "<td class='" + promptDate + "'>" + mapOfFounds.get(prompt).replace(/,$/, ''); + "</td>";
          }
          if (jsonResult?.output[outLen-1]?.content[0]?.annotations) {
            for (const item of jsonResult.output[outLen-1].content[0].annotations){
              link = item.url.split("/")[2];
              if(!links.includes(link)){
                links += "|" + link;
                document.getElementById("tmpLinks").innerHTML += "<tr><td>" + link + "</td></tr>";
              }
            }
          }
          loadingOverlay.style.display = 'none';
        }
      });
    }
  }

  const currentDate = new Date();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1;
  const dayOfMonth = currentDate.getDate();

  const promptDate = dayOfMonth + "-" + month + "-" + year;
  for(item of prompts) {
    let prompt = item.textContent;
    if(prompt.length > 0) {
      document.getElementById('trHeadOfResult').innerHTML += "<th class='" + promptDate + "'>" + promptDate + "</th>";
      break;
    }
  }*/
  /*
  for(item of prompts) {
    let prompt = item.textContent;
    if(prompt.length > 0) {
      if(mapOfFounds.get(prompt).length === 0) {
        mapOfFounds.set(prompt, "♾️");
      }
      item.parentNode.innerHTML += "<td class='" + promptDate + "'>" + mapOfFounds.get(prompt).replace(/,$/, ''); + "</td>";
    }
  }*/
}

function clean() {
  document.getElementById("result").innerHTML='';
  emojiIndex = 0;
  setOfPrompts.clear();
}

function addKeyword() {
  const keywords = document.getElementById("newKeyword").value.split(',');
  const keywordsTable = document.getElementById("keywords");
  for (keyword of keywords){
    keywordsTable.innerHTML += "<tr><td><a href='#' onclick='this.parentNode.parentNode.remove(); return false;'>❌</a></td><td class='keyword'>" + keyword + "</td></tr>";
  }
}
