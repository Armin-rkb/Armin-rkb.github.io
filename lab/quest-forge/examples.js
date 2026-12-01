// Hand-written sample quests in the exact shape the API returns,
// so visitors without an API key can see what Quest Forge produces.
export const EXAMPLES = [
  {
    seed: "A retired lighthouse keeper who still lights the lamp every night, even though the sea dried up years ago.",
    quest: {
      title: "The Lamp Over Dry Sand",
      location: "Saltmere, a fishing town at the edge of a white desert",
      giver: { name: "Oda Brannick", role: "retired lighthouse keeper", personality: "stubborn, gentle, keeps exact logbooks" },
      hook: "Oil's running low, and the lamp must burn tonight. Something out there still needs to find its way home.",
      objectives: [
        { verb: "talk", text: "Ask the townsfolk why nobody else will sell Oda lamp oil." },
        { verb: "explore", text: "Follow the old shipping lane across the dry seabed to the wreck of the Merrow." },
        { verb: "find", text: "Recover a sealed oil cask and Oda's missing logbook from the wreck's hold." },
        { verb: "solve", text: "Use the logbook's last entries to re-align the lighthouse lens before dusk." },
      ],
      choice: {
        prompt: "As the lamp comes on, a ghost ship drifts across the sand toward the light, carrying Oda's lost crew.",
        options: [
          { label: "Keep the lamp burning", consequence: "The crew comes ashore for one night of goodbyes, but the ship stays bound to Saltmere and returns every year." },
          { label: "Let the lamp go dark", consequence: "The ship sails on and the crew finally rests; Oda gives you the keys to the lighthouse and leaves town at dawn." },
        ],
      },
      twist: "The logbook shows Oda dried the sea on purpose: a bargain to stop the storm that took the Merrow, paid for with the town's harbour.",
      reward: "Oda's brass spyglass, which reveals hidden paths across the desert, and the town's trust.",
      design_notes: "The quest turns a quiet routine into a mystery the player solves with simple verbs, then hands them an emotional choice instead of a combat climax. The desert-seabed setting lets level designers reuse a wreck as a dungeon without needing water.",
    },
  },
  {
    seed: "A vending machine in an abandoned office that only accepts secrets instead of coins.",
    quest: {
      title: "Insert Secret to Continue",
      location: "Floor 13 of the empty Halvorsen Tower",
      giver: { name: "SNAKKO-3000", role: "a sentient vending machine", personality: "chirpy, nosy, terrible at keeping secrets" },
      hook: "Hiya, valued customer! Slot B4 holds the master keycard. Price: one (1) juicy secret. No refunds!",
      objectives: [
        { verb: "explore", text: "Search the abandoned cubicles for sticky notes, diaries and old emails." },
        { verb: "sneak", text: "Get past the cleaning robot that shreds any paper it finds." },
        { verb: "talk", text: "Trade gossip with the office plant, which has heard everything for ten years." },
        { verb: "deliver", text: "Feed three secrets to SNAKKO-3000, each juicier than the last." },
      ],
      choice: {
        prompt: "SNAKKO's final slot only accepts a secret about you.",
        options: [
          { label: "Tell the truth", consequence: "You get the keycard, but SNAKKO will blurt your secret to the next customer who walks in." },
          { label: "Feed it a lie", consequence: "SNAKKO jams, the floor's power dies and you have to find another way down in the dark." },
        ],
      },
      twist: "The secrets you collected all point to the same person: SNAKKO was built by the CEO to collect evidence before the company vanished.",
      reward: "The master keycard and a can of Mystery Soda that changes flavour depending on your last choice.",
      design_notes: "Collecting secrets turns a plain fetch quest into environmental storytelling, so players learn the tower's history while they play. The final choice is comic on the surface but asks the player what they are willing to give up.",
    },
  },
];
