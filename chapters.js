const photo = (file, caption, framing = {}) => ({
  src: "./gallery/" + file + ".webp",
  caption,
  ...framing,
});

export const chapters = [
  {
    slug: "stay",
    name: "Stay",
    title: "The cottages",
    cover: {
      src: "./cottage.webp",
      caption: "A raised cottage among the trees at Tiger Cove",
    },
    summary:
      "Eight spacious cottages for more than 20 guests, with a restaurant and room around the fire.",
    description:
      "Our eight spacious cottages can accommodate more than 20 guests in total. Choose a double or triple-bed arrangement, or tell us how many are coming and we can arrange extra beds.",
    quote:
      "The best part of an early start is coming back with a story for the breakfast table.",
    groups: [
      {
        title: "Inside the cottages",
        text: "After a dusty drive, there’s a cool room waiting. When you call, we’ll help match your group to the beds you need.",
        photos: [
          photo("stay4.jpg", "A double bed beneath the curtained window"),
          photo(
            "tripple_bed_stay.jpg",
            "Triple-bed arrangement with a chair by the window",
          ),
          photo("stay1.jpg", "The cottage bedroom from the doorway"),
          photo("stay2.jpg", "Separate beds and space to unpack"),
          photo("stay.jpg", "The washbasin and mirror inside the room", {
            position: "50% 62%",
          }),
        ],
      },
      {
        title: "Dinner and a bonfire",
        text: "Our experienced chef prepares meals at the farm’s restaurant. Ask us to arrange a bonfire for your group after dinner. From meal requests to help settling in, our team is here throughout your stay.",
        photos: [
          photo(
            "bonfire.jpg",
            "Guests gather by the bonfire outside the cottages",
          ),
        ],
      },
    ],
  },
  {
    slug: "tigers",
    name: "Tigers",
    title: "Tigers of Tipeshwar",
    cover: photo(
      "tipeshwar-wildlife-sanctuary.jpg",
      "A tiger looks back from the edge of the grass",
    ),
    summary:
      "Meet Veer, Bakasur and Daisy through photographs from the forest.",
    description:
      "Veer, Bakasur and Daisy are three of Tipeshwar’s well-known tigers. These portraits follow them from the open track to the water’s edge.",
    quote: "For a moment the grass has stripes. Then the tiger turns its head.",
    groups: [
      {
        title: "Veer",
        photos: [
          photo(
            "Veer_tiger.jpg",
            "Veer pauses at the water’s edge · Sridhar Sivaram",
          ),
          photo("veer.jpeg", "A portrait of Veer on the track"),
        ],
      },
      {
        title: "Bakasur",
        photos: [
          photo(
            "bakasur.jpg",
            "Bakasur, close enough in the photograph to trace his whiskers",
          ),
          photo("bakasur.jpeg", "Bakasur resting beside the pool"),
        ],
      },
      {
        title: "Daisy",
        photos: [
          photo(
            "daisy2.jpeg",
            "Daisy in the water with cubs · Ankit Kankane Photography",
          ),
          photo("daisy.jpeg", "Daisy walking through bright grass"),
        ],
      },
      {
        title: "Under the canopy",
        photos: [
          photo(
            "Tigers.webp",
            "A tiger stands among the trees on the leaf-covered forest floor",
          ),
        ],
      },
    ],
  },
  {
    slug: "birds",
    name: "Birds",
    title: "Birds of the forest",
    cover: photo(
      "Bird_tippeshwar.webp",
      "A blue-winged bird perched among bare branches",
    ),
    summary: "Look up into the branches and down among the leaves.",
    description:
      "Start with a patch of blue in the branches. Then bring your binoculars down to the leaf litter, where a bright-winged parent returns to a nest of hungry chicks.",
    quote: "I heard the branch sing long before I saw what was sitting on it.",
    groups: [
      {
        title: "At the nest",
        photos: [
          photo(
            "indian-paradise-flycatcher.webp",
            "Indian paradise flycatcher beside its nestlings",
          ),
          photo(
            "Bird_section.webp",
            "A parent bird brings food to chicks in a nest among the leaves",
          ),
        ],
      },
      {
        title: "On the branch",
        photos: [
          photo(
            "Birds-Bees_Wildlife-Biodiversity_Tipeshwar_WLI-768x768.jpg.webp",
            "An owl peers out from green leaves",
            { square: true },
          ),
          photo("Birds.webp", "Two birds share a low perch"),
          photo(
            "peacock_bird.jpg",
            "A peacock balances its long train along a fallen branch",
            { position: "50% 20%" },
          ),
        ],
      },
    ],
  },
  {
    slug: "deer-and-bears",
    name: "Other animals",
    title: "Other animals",
    cover: photo(
      "deerspotter_tippeshwar.jpeg",
      "A spotted deer steps out onto a forest track",
    ),
    summary:
      "Follow a spotted herd and look closer at bears in the wildlife album.",
    description:
      "A spotted herd moves through the shade. One deer breaks into a leap, its white markings suddenly clear against the dry brush.",
    quote:
      "Four hooves leave the earth, and for a heartbeat the clearing belongs to one deer.",
    groups: [
      {
        title: "Spotted deer",
        photos: [
          photo(
            "deer.jpeg",
            "A herd of spotted deer grazing at the forest edge",
          ),
          photo("deer2.jpeg", "A spotted deer caught in mid-leap"),
        ],
      },
      {
        title: "Bears",
        photos: [
          photo(
            "tippeshwar_bears.webp",
            "Bear portrait with a pale crescent on the chest",
          ),
          photo("bear.jpeg", "Sloth bear on a forest track · Wild Excursions", {
            position: "50% 50%",
          }),
        ],
      },
    ],
  },
];
