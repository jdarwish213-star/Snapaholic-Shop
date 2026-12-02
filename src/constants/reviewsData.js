const avatar = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=150&h=150&q=80&crop=faces`;

export const reviews = [
  {
    id: 1,
    name: "Nour Haddad",
    city: "Beirut",
    product: "Huda Beauty Easy Bake Powder",
    rating: 5,
    text: "The powder is so soft and keeps my skin matte all day. Delivery was fast and the product is 100% authentic. Will order again.",
    avatar: avatar("photo-1494790108377-be9c29b29330"),
  },
  {
    id: 2,
    name: "Sara El Khoury",
    city: "Tripoli",
    product: "Mielle Rosemary Mint Oil",
    rating: 5,
    text: "I've been using the rosemary oil for three weeks and my hair feels stronger already. Packaging was perfect and arrived in 3 days.",
    avatar: avatar("photo-1438761681033-6461ffad8d80"),
  },
  {
    id: 3,
    name: "Rania Mansour",
    city: "Saida",
    product: "Tarte Shape Tape Concealer",
    rating: 5,
    text: "Best concealer I've tried. Full coverage without creasing. Snapaholic always has the real products — highly recommend.",
    avatar: avatar("photo-1544005313-94ddf0286df2"),
  },
  {
    id: 4,
    name: "Layla Farah",
    city: "Jounieh",
    product: "The Ordinary Niacinamide",
    rating: 4,
    text: "Great serum for the price. My pores look smaller and skin is clearer. Customer service answered me quickly on WhatsApp.",
    avatar: avatar("photo-1534528741775-53994a69daeb"),
  },
  {
    id: 5,
    name: "Maya Abi",
    city: "Zahle",
    product: "Celimax Vita A Retinal Shot",
    rating: 5,
    text: "Love this booster. Skin looks tighter and brighter after two weeks. Cash on delivery made it so easy.",
    avatar: avatar("photo-1580489944761-15a19d654956"),
  },
  {
    id: 6,
    name: "Yara Chamoun",
    city: "Beirut",
    product: "Franck Olivier Body Powder",
    rating: 5,
    text: "Smells amazing and lasts. Ordered twice already. Everything arrived sealed and original. Trust this shop completely.",
    avatar: avatar("photo-1573496359142-b8d87734a5a2"),
  },
];