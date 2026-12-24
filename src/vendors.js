// The folk of Bellmourn: who keeps which stall, what they say, and what they sell. Pure data; the shop (src/shop.js
// vendorStock) turns each stock rule into items through itemsBy, so the shelves follow the item tables as they change.
//
// A stock rule is a list of lines { kind, type, tierMin, tierMax, where, n }: of what itemsBy gives for the line (less
// what Lord Straker already has), n are taken, spread evenly from the cheapest to the dearest, so a stall always shows
// its whole range. The town is the first place on the journey: tierMax 2 keeps its shelves shallow. To rebalance a
// stall, change its lines here and nothing else.
const T = 2;   // the deepest tier the town keeps

export const VENDORS = {
  garrick: { name: 'Garrick Ironhand', title: 'Weaponsmith', he: 'HE',
    stock: [{ kind: 'weapon', type: ['sword', 'sabre', 'rapier'], tierMax: T, n: 4 }, { kind: 'weapon', type: ['dagger', 'knife', 'spear'], tierMax: T, n: 3 }, { kind: 'weapon', type: ['bow', 'crossbow'], tierMax: T, n: 2 }],
    say: { hello: ['STEEL FOR THE SLAUGHTER. PICK YOUR POISON: EDGES, HAFTS OR BOWS.', 'I GROUND EVERY EDGE IN HERE MYSELF.'], bought: ['KEEP IT OILED.', 'POINTY END GOES IN THE DEAD ONE.'], sold: ['I WILL GRIND THE NICKS OUT.'], poor: ['STEEL COSTS. COME BACK HEAVIER.'] } },
  stevie: { name: 'Stevie the Stronger', title: 'Armourer', he: 'SHE',
    stock: [{ kind: 'helm', tierMax: T, n: 3 }, { kind: 'armour', tierMax: T, n: 3 }, { kind: 'boots', tierMax: T, n: 2 }],
    say: { hello: ['THE DEAD HIT HARD DOWN THERE. WEAR SOMETHING THICKER THAN HOPE.', 'IT FITS. IT ALL FITS, IF YOU BELIEVE.'], bought: ['THAT WILL TURN A CLAW.', 'STAND UP STRAIGHT IN IT.'], sold: ['DENTED. I CAN WORK WITH DENTED.'], poor: ['NOT ENOUGH. NOT EVEN FOR THE GREAVES.'] } },
  homunculus: { name: 'Homunculus the Proud', title: 'Blacksmith', he: 'HE',
    stock: [{ kind: 'weapon', type: ['mace', 'morningstar', 'hammer'], tierMax: T, n: 3 }, { kind: 'weapon', type: ['axe', 'greataxe'], tierMax: T, n: 3 }, { kind: 'weapon', type: ['greatsword', 'greathammer', 'halberd'], tierMax: T, n: 3 }],
    say: { hello: ['HOMUNCULUS THE PROUD, SMITH AND PALADIN OF THE LIGHT! HAND IT OVER.', 'HAMMER AND FAITH WILL SEE TO THE REST.', 'HALT. ADMIRE THE WORK. NOW BUY IT.'], bought: ['I FIND I LIKE YOU.', 'PATIENCE TOOK THE BLOWS. VERDICT GAVE THEM. YOU CARRY THEM.'], sold: ['WHO FORGED THIS? NO MATTER. I WILL FORGIVE IT.'], poor: ['THE ANVIL DOES NOT HAGGLE. NEITHER DO I.'] } },
  lily: { name: 'Lily Belle the Veiled', title: 'Enchanter', he: 'SHE',
    stock: [{ kind: 'spell', tierMax: T, n: 5 }, { kind: 'amulet', tierMax: T, n: 2 }],
    say: { hello: ['GOOD EVENING. SPELLS ON THE LEFT, AMULETS ON THE RIGHT. THE CRYSTAL IS NOT FOR SALE.', 'SPEAK SOFTLY. THE CRYSTAL LISTENS.'], bought: ['IT HAS AGREED TO YOU.', 'BE KIND TO IT. IT REMEMBERS.'], sold: ['I WILL TEACH IT BETTER MANNERS.'], poor: ['THE PRICE IS THE PRICE. EVEN FOR YOU.'] } },
  wren: { name: 'Old Mother Wren', title: 'Alchemist', he: 'SHE', draught: true,
    stock: [{ kind: 'ring', tierMax: T, where: (it) => it.regen || it.mend || it.leech || it.con, n: 3 }, { kind: 'amulet', tierMax: 1, n: 1 }],
    say: { hello: ['RED FOR BLOOD, BLUE FOR WITS, PURPLE FOR BOTH. ORANGE... FOR WHEN YOU MEAN IT.', 'DRINK IT. DON\'T SNIFF IT.'], bought: ['SHAKE IT FIRST. NO, NOT LIKE THAT.', 'HEH. GOOD.'], sold: ['IT\'LL GO IN SOMETHING.'], poor: ['NO COIN, NO CORK.'] } },
  zafir: { name: 'Zafir the Lapidary', title: 'Gem merchant', he: 'HE',
    stock: [{ kind: 'ring', tierMax: T, n: 5 }],
    say: { hello: ['WELCOME, MY FRIEND! BRING ME THREE STONES OF A KIND, AND I WILL MAKE YOU A BETTER ONE.', 'HOLD IT TO THE LAMP. SEE?'], bought: ['IT SUITS YOUR HAND.', 'IT WILL SING FOR YOU.'], sold: ['A DULL STONE. I WILL WAKE IT.'], poor: ['STONES ARE PATIENT. SO AM I. COME BACK.'] } },
  jamie: { name: 'Jamie the Curator', title: 'Jeweller', he: 'HE',
    stock: [{ kind: 'amulet', tierMax: T, n: 3 }, { kind: 'scarf', tierMax: T, n: 3 }],
    say: { hello: ['I CAN DRILL A SOCKET IN YOUR GEAR, OR PRY THOSE GEMS BACK OUT. DO NOT SAY TRINKET.', 'EVERY PIECE HAS A STORY. MOST ARE TRUE.'], bought: ['CATALOGUED, AND YOURS.', 'MIND THE CLASP.'], sold: ['IT GOES IN THE COLLECTION.'], poor: ['THE COLLECTION DOES NOT LEND.'] } },
  fortunato: { name: 'Fortunato', title: 'Gambler', he: 'HE',
    stock: [{ kind: ['ring', 'amulet', 'scarf', 'boots'], tierMax: T + 1, where: (it) => it.lck || it.gold || it.crit, n: 4 }, { kind: 'weapon', type: ['throw', 'pistol'], tierMax: T, n: 2 }],
    say: { hello: ['FORTUNE FAVOURS THE FOOLISH! WHO KNOWS WHAT LURKS INSIDE?', 'HEADS, YOU BUY. TAILS, YOU BUY.'], bought: ['NO REFUNDS. I SAY THAT AS A FRIEND.', 'THE HOUSE THANKS YOU.'], sold: ['A GAMBLE. I LIKE IT.'], poor: ['EMPTY POCKETS? I KNOW THE FEELING.'] } },
  malakor: { name: 'Malakor the Ash-Wanderer', title: 'Travelling merchant', he: 'HE',
    stock: [{ kind: 'fam', tierMax: T, n: 2 }, { kind: ['helm', 'armour', 'ring', 'amulet'], tierMin: T, tierMax: T + 1, n: 3 }, { kind: 'weapon', type: ['whip', 'chain', 'rod'], tierMax: T + 1, n: 2 }],
    say: { hello: ['MARKS OF THE DEEP ABYSS... YES, THE REEK OF BRIMSTONE CLINGS TO YOU.', 'I HAVE WALKED FURTHER THAN YOUR CASTLE. LOOK.'], bought: ['IT KNOWS THE WAY DOWN.', 'CARRY IT WELL. IT HAS BEEN CARRIED WORSE.'], sold: ['ASH TO ASH. I WILL TAKE IT.'], poor: ['THE ROAD TAKES COIN. SO DO I.'] } },
};
export const isVendor = (who) => !!VENDORS[who];

// what the town says as he passes (a balloon, at most 90 letters), and who says it
export const LINES = {
  bram: ['COURSE YOU ARE.', 'ROOM\'S PAID. BREAKFAST ISN\'T.', 'TWELVE ON THE SLATE. YOU\'D MAKE THIRTEEN.', 'MIND THE STEP. MIND THE BELL. MIND YOURSELF.'],
  jory: ['LAMPS LIT, DEAD OUT. THAT\'S THE RULE.', 'THE PINES ARE FULL OF THEM TONIGHT.', 'GATE\'S OPEN. I WOULDN\'T.'],
  silas: ['NINE COFFINS IN MY YARD, AND NONE IN THE GROUND.', 'I MEASURED YOU ALREADY. HABIT.', 'THE BELL RANG THREE TIMES LAST NIGHT. IT ALWAYS DOES NOW.'],
  dusty: ['HE MEANS HELLO.', 'THE HAMMER\'S CALLED VERDICT. THE ANVIL\'S PATIENCE. DON\'T ASK.', 'DON\'T TOUCH THE TROUGH. IT\'S NOT WATER, IT\'S HIS.'],
  homunculus: ['HALT. ADMIRE THIS.', 'PATIENCE TAKES THE BLOW. VERDICT DELIVERS IT.', 'THAT IS NOT STEAM. THAT IS THE IRON SIGHING WITH RELIEF.'],
};
