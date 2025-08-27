function main() {
    debug = true;
    console.log("main()");
    console.log("Tangential Cold Simple Initiative Tracker");
    console.log("https://tangentialcold.com");
    cfg = {
        characters: [],
        round: 1,
        maxchars: 15
    };

    if (debug) {
        testCharacters(cfg);
        display_characters(cfg);
        display_npcs(cfg);
    }

}

function vanity() {}


function testCharacters(cfg) {
    for (i = 1; i < 11; i++) {
        let char_name = "Player " + i;
        let init_value = Math.floor(Math.random() * 25) + i;
        let npc_flag = Math.floor(Math.random() * 654321) % 2; // 1 for yes NPC
        cfg.characters.push({
            name: char_name,
            init: init_value,
            round: 1,
            npc: npc_flag
        });
        // console.log({name: char_name, init: init_value, round: 1});
    }
    // console.log(cfg.characters);
    sort_characters();
}


function sort_characters() {
    console.log("sort_characters");
    cfg.characters.sort(function compareFn(a, b) {
        return b.init - a.init;
    });
}

function display_npcs(cfg) {
    let left_npc = "";
    let right_npc = "";
    let toggle = 0;
    for (const c of cfg.characters.filter(x => x.npc == 1)) {
        if ((toggle % 2) == 0) {
            left_npc += npc_to_html(c, toggle);
        } else {
            right_npc += npc_to_html(c, toggle);
        }
        toggle += 1;
    }
    $("#npc_col1").html(left_npc);
    $("#npc_col2").html(right_npc);

}

function hp_update(divid, diff) {
    // console.log("hp_update("+divid+")");
    let nameid = "#name_" + divid;
    currhp = $("#" + divid).val();
    if (isNaN(parseInt(currhp))) {
        console.log("Value retrieved does not parse as an Int.  Setting to 0");
        currhp = 0;
    }
    nexthp = parseInt(currhp) + diff;
    // console.log("Update from " + currhp + " to " + nexthp);
    $("#" + divid).val(nexthp);
    if (nexthp > 0) {
        $(nameid).removeClass("has-text-danger");
    } else {
        $(nameid).addClass("has-text-danger");
    }

}

function display_characters(cfg) {
    // #init_list
    let html = "";
    for (const c of cfg.characters) {
        html += character_to_html(c);
    }
    $('#init_list').html(html);
}

function npc_to_html(character, i) {
    // console.log("npc_to_html");
    // console.log(character,i);
    let id = "npc_" + i;
    let name = character.name;
    retval = `
<div class="card">
  <div class="card-header">
    <div class="card-header-title" id="name_DIVID">
      NPC : CHARACTERNAME
    </div>
  </div>
  <div class="card-content">
    <nav class="level">
      <div class="level-left">
        <p class="subtitle">
          <strong>HP</strong>
        </p>
      </div>
      <div class="level-right">
        <div class="field has-addons">
          <p class="control">
            <input class="input" type="text" placeholder="50" size="4" value="50" id="DIVID">
          </p>
        </div>
      </div>
    </nav>
    <div class="card-footer">
      <div class="card-footer-item">
        <button class="button is-success" onClick="hp_update('DIVID',10)">+10</button>
        <button class="button is-success" onClick="hp_update('DIVID',1)">+1</button>
        <button class="button is-warning" onClick="hp_update('DIVID',-10)">-10</button>
        <button class="button is-warning" onClick="hp_update('DIVID',-1)">-1</button>
      </div>
    </div>
  </div>
</div><!-- /card -->
    `;
    return retval.replace("CHARACTERNAME", name).replaceAll("DIVID", id);


}

function character_to_html(character) {
    // console.log("character_to_html()");
    // console.log(character);
    let name = character.name;
    let init = character.init;
    let round = character.round;
    retval = `
<nav class="level">
    <div class="level-item has-text-center">
      <div>
        <p class="heading">Round</p>
        <p class="title">ROUND</p>
      </div>
    </div>
    <div class="level-item has-text-center">
      <div>
        <p class="heading">Name</p>
        <p class="title">CHARNAME</p>
      </div>
    </div>
    <div class="level-item has-text-center">
      <div>
        <p class="heading">Initiative</p>
        <p class="title">INITVALUE</p>
      </div>
    </div>
</nav>
    `;
    return retval.replace("INITVALUE", init).replace("CHARNAME", name).replace("ROUND", round);

}

function next_turn() {
    // take first char from array
    // Increment round
    // add to end of character array
    // check round of character[0] and update screen as needed.
    // Just in case we have no characters
    if (cfg.characters.length > 0) {
        let x = cfg.characters.shift();
        let r = x.round + 1;
        // console.log("Update Round on " + x.name + " from " + x.round + " to " + r);
        cfg.characters.push({
            name: x.name,
            init: x.init,
            round: r,
            npc: x.npc
        });
        update_current_round(cfg.characters[0].round);
        display_characters(cfg);
    }
}

function update_current_round(round) {
    cfg.round = round;
    $("#round").html("Current Round : " + round);
}

function toggle_modal(div) {
    // console.log("toggle_modal("+div+")");
    let active = "is-active";
    let is_visible = $(div).hasClass(active);

    if (is_visible) {
        $(div).removeClass(active);
    } else {
        $(div).addClass(active);
    }
}

function process_characters() {
    let max_characters = cfg.maxchars;
    // pc_name_ , pc_init_ , pc_npc_
    cfg.characters = [];

    for (let i = 0; i < max_characters; i++) {
        let name = $("#pc_name_" + i).val();
        let init = $("#pc_init_" + i).val();
        let npcflag = $("#pc_npc_" + i).is(":checked");
        if (isNaN(parseFloat(init))) {
            init = 0;
        } else {
            init = parseFloat(init);
        }
        if (name.length > 0) {
            // I think we have someone to import
            cfg.characters.push({
                name: name,
                init: init,
                round: 1,
                npc: npcflag
            });
        }
    }
    sort_characters();
    display_characters(cfg);
    display_npcs(cfg);
    toggle_modal("#setupdiv");
    $("#main").show();
}

function configure_setup() {
    let max_characters = cfg.maxchars;

    let form = "";
    for (let i = 0; i < max_characters; i++) {
        form += form_html(i);
    }
    $("#enterform").html(form);
}

function form_html(i) {
    let retval = `
<div class="field is-small is-grouped">
    <label class="label is-small">Name</label>
    <div class="control is-small">
        <input class="input" type="text" placeholder="Name" id="pc_name_DIVID">
    </div>
    <label class="label is-small">Initiative</label>
    <div class="control is-small">
        <input class="input" type="text" placeholder="initiative" id="pc_init_DIVID">
    </div>
    <div class="control">
        <label class="checkbox is-small">
            <input type="checkbox" id="pc_npc_DIVID">NPC
        </label>
    </div>
</div><!-- /field -->
    `;
    return retval.replaceAll("DIVID", i);

}

function setup() {
    console.log("setup()");
    let setupdiv = "#setupdiv";
    configure_setup();
    toggle_modal(setupdiv);

}

function configure_characters() {}

function reset() {
    console.log("reset()");
    setup();
    display_characters(cfg);
    display_npcs(cfg);

}

$(document).ready(main);
