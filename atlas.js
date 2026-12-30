// Canonically sorted passage pairs. Rank fields preserve the ordering of each testament.
const links = [
 ["Seed of a woman (virgin birth)", "Genesis 3:15", "Galatians 4:4–5", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 0, 378, [1]],
 ["Seed of a woman (virgin birth)", "Genesis 3:15", "Matthew 1:18", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 1, 3, [1]],
 ["He will bruise Satan's head", "Genesis 3:15", "Hebrews 2:14", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 2, 413, [2]],
 ["He will bruise Satan's head", "Genesis 3:15", "1 John 3:8", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 3, 445, [2]],
 ["Christ's heel would be bruised with nails on the cross", "Genesis 3:15", "Matthew 27:35", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 4, 105, [3]],
 ["Christ's heel would be bruised with nails on the cross", "Genesis 3:15", "Luke 24:39–40", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 5, 198, [3]],
 ["The bodily ascension to heaven illustrated", "Genesis 5:24", "Mark 16:19", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 6, 134, [4]],
 ["The bodily ascension to heaven illustrated", "Genesis 5:24", "Revelation 12:5", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 7, 456, [4]],
 ["The God of Shem will be the Son of Shem", "Genesis 9:26–27", "Luke 3:23–36", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 8, 166, [5]],
 ["Seed of Abraham will bless all nations", "Genesis 12:3", "Galatians 3:8", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 9, 370, [6]],
 ["Seed of Abraham will bless all nations", "Genesis 12:3", "Acts 3:25–26", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 10, 325, [6]],
 ["The Promise made to Abraham's Seed", "Genesis 12:7", "Galatians 3:16", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 11, 374, [7]],
 ["A priest after the order of Melchizedek", "Genesis 14:18", "Hebrews 6:20", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 12, 418, [8]],
 ["King of Peace and Righteousness", "Genesis 14:18", "Hebrews 7:2", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 13, 420, [9]],
 ["The Last Supper foreshadowed", "Genesis 14:18", "Matthew 26:26–29", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 14, 76, [10]],
 ["Seed of Isaac (Gen. 21:12)", "Genesis 17:19", "Romans 9:7", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 15, 354, [11]],
 ["The Lamb of God promised", "Genesis 22:8", "John 1:29", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 16, 211, [12]],
 ["The promise to Abraham", "Genesis 22:18", "Galatians 3:16", "Reference", "Paul identifies Christ as the offspring through whom the promise to Abraham reaches the nations.", 17, 375, [13]],
 ["The Seed of Isaac promised as the Redeemer", "Genesis 26:2–5", "Hebrews 11:18", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 18, 430, [14]],
 ["The Bridge to heaven", "Genesis 28:12", "John 1:51", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 19, 216, [15]],
 ["The Seed of Jacob", "Genesis 28:14", "Luke 3:34", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 20, 169, [16]],
 ["The time of His coming", "Genesis 49:10", "Luke 2:1–7", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 21, 155, [17]],
 ["The time of His coming", "Genesis 49:10", "Galatians 4:4", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 22, 376, [17]],
 ["The Seed of Judah", "Genesis 49:10", "Luke 3:33", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 23, 168, [18]],
 ["Called Shiloh or One Sent", "Genesis 49:10", "John 17:3", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 24, 280, [19]],
 ["Messiah to come before Judah lost identity", "Genesis 49:10", "John 11:47–52", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 25, 253, [20]],
 ["Unto Him shall the obedience of the people be", "Genesis 49:10", "John 10:16", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 26, 250, [21]],
 ["The Great \"I AM\"", "Exodus 3:13–15", "John 4:26", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 27, 225, [22]],
 ["The Great \"I AM\"", "Exodus 3:13–15", "John 8:58", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 28, 244, [22]],
 ["The Lamb presented to Israel 4 days before Passover", "Exodus 12:3–6", "Mark 11:7–11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 29, 123, [23]],
 ["A Lamb without blemish", "Exodus 12:5", "Hebrews 9:14", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 30, 426, [24]],
 ["A Lamb without blemish", "Exodus 12:5", "1 Peter 1:19", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 31, 434, [24]],
 ["The blood of the Lamb saves from wrath", "Exodus 12:13", "Romans 5:8", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 32, 349, [25]],
 ["Christ is our Passover", "Exodus 12:21–27", "1 Corinthians 5:7", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 33, 360, [26]],
 ["The Passover lamb", "Exodus 12:46", "John 19:36", "Typology", "John connects the unbroken bones of Jesus at his death with Scripture. The Passover instructions prescribe that the bones of the lamb remain whole.", 34, 304],
 ["Not a bone of the Lamb to be broken", "Exodus 12:46", "John 19:31–36", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 35, 298, [27]],
 ["His exaltation predicted as Yeshua", "Exodus 15:2", "Acts 7:55–56", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 36, 331, [28]],
 ["His Character-Holiness", "Exodus 15:11", "Luke 1:35", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 37, 150, [29]],
 ["His Character-Holiness", "Exodus 15:11", "Acts 4:27", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 38, 329, [29]],
 ["Bread in the wilderness", "Exodus 16:4", "John 6:31–35", "Typology", "After the crowd recalls the manna, Jesus turns their attention to the Father who gives bread from heaven and identifies himself as the bread of life.", 39, 234],
 ["The Spiritual Rock of Israel", "Exodus 17:6", "1 Corinthians 10:4", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 40, 361, [30]],
 ["His Character-Merciful", "Exodus 33:19", "Luke 1:72", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 41, 154, [31]],
 ["His sacrifice a sweet smelling savor unto God", "Leviticus 1:2–9", "Ephesians 5:2", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 42, 387, [32]],
 ["The leper cleansed-Sign to priesthood", "Leviticus 14:11", "Luke 5:12–14", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 43, 178, [33]],
 ["The leper cleansed-Sign to priesthood", "Leviticus 14:11", "Acts 6:7", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 44, 330, [33]],
 ["Prefigures Christ's once-for-all death", "Leviticus 16:15–17", "Hebrews 9:7–14", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 45, 424, [34]],
 ["Suffering outside the Camp", "Leviticus 16:27", "Matthew 27:33", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 46, 103, [35]],
 ["Suffering outside the Camp", "Leviticus 16:27", "Hebrews 13:11–12", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 47, 432, [35]],
 ["The Blood-the life of the flesh", "Leviticus 17:11", "Matthew 26:28", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 48, 77, [36]],
 ["The Blood-the life of the flesh", "Leviticus 17:11", "Mark 10:45", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 49, 122, [36]],
 ["It is the blood that makes atonement", "Leviticus 17:11", "Romans 3:23–24", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 50, 348, [37]],
 ["It is the blood that makes atonement", "Leviticus 17:11", "1 John 1:7", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 51, 442, [37]],
 ["The Drink-offering: \"If any man thirst\"", "Leviticus 23:36–37", "John 7:37", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 52, 238, [38]],
 ["Not a bone of Him broken", "Numbers 9:12", "John 19:31–36", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 53, 299, [39]],
 ["Lifted up in the wilderness", "Numbers 21:8–9", "John 3:14–15", "Typology", "Jesus compares the lifting up of the bronze serpent by Moses to the lifting up of the Son of Man.", 54, 221],
 ["The serpent on a pole-Christ lifted up", "Numbers 21:9", "John 3:14–18", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 55, 222, [40]],
 ["The serpent on a pole-Christ lifted up", "Numbers 21:9", "John 12:32", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 56, 263, [40]],
 ["Time: \"I shall see him, but not now.\"", "Numbers 24:17", "John 1:14", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 57, 206, [41]],
 ["Time: \"I shall see him, but not now.\"", "Numbers 24:17", "Galatians 4:4", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 58, 377, [41]],
 ["The prophet like Moses", "Deuteronomy 18:15", "Acts 3:22–26", "Prophecy", "Peter recalls Moses’ promise of a prophet and calls his listeners to heed the servant whom God raised up.", 59, 324],
 ["\"This is of a truth that prophet.\"", "Deuteronomy 18:15", "John 6:14", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 60, 233, [42]],
 ["\"Had ye believed Moses, ye would believe me.\"", "Deuteronomy 18:15–16", "John 5:45–47", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 61, 232, [43]],
 ["Sent by the Father to speak His word", "Deuteronomy 18:18", "John 8:28–29", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 62, 240, [44]],
 ["Whoever will not hear must bear his sin", "Deuteronomy 18:19", "Acts 3:22–23", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 63, 323, [45]],
 ["Cursed is he that hangs on a tree", "Deuteronomy 21:23", "Galatians 3:10–13", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 64, 372, [46]],
 ["The Captain of our salvation", "Joshua 5:14–15", "Hebrews 2:10", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 65, 411, [47]],
 ["Christ, our kinsman, has redeemed us", "Ruth 4:4–10", "Ephesians 1:3–7", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 66, 380, [48]],
 ["Shall be an anointed King to the Lord", "1 Samuel 2:10", "Matthew 28:18", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 67, 118, [50]],
 ["Shall be an anointed King to the Lord", "1 Samuel 2:10", "John 12:15", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 68, 258, [50]],
 ["A Faithful Priest", "1 Samuel 2:35", "Hebrews 2:17", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 69, 415, [49]],
 ["A Faithful Priest", "1 Samuel 2:35", "Hebrews 3:1–3,6", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 70, 416, [49]],
 ["A Faithful Priest", "1 Samuel 2:35", "Hebrews 7:24–25", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 71, 422, [49]],
 ["David's Seed", "2 Samuel 7:12", "Matthew 1:1", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 72, 0, [51]],
 ["His Kingdom is everlasting", "2 Samuel 7:13", "2 Peter 1:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 73, 441, [52]],
 ["The Son of God", "2 Samuel 7:14", "Luke 1:32", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 74, 141, [53]],
 ["The Son of God", "2 Samuel 7:14", "Romans 1:3–4", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 75, 345, [53]],
 ["David's house established forever", "2 Samuel 7:16", "Luke 3:31", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 76, 167, [54]],
 ["David's house established forever", "2 Samuel 7:16", "Revelation 22:16", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 77, 464, [54]],
 ["The bodily ascension to heaven illustrated", "2 Kings 2:11", "Luke 24:51", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 78, 199, [55]],
 ["David's Seed", "1 Chronicles 17:11", "Matthew 1:1", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 79, 1, [56]],
 ["David's Seed", "1 Chronicles 17:11", "Matthew 9:27", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 80, 33, [56]],
 ["To reign on David's throne forever", "1 Chronicles 17:12–13", "Luke 1:32–33", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 81, 145, [57]],
 ["\"I will be His Father, He...my Son.\"", "1 Chronicles 17:13", "Hebrews 1:5", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 82, 403, [58]],
 ["Mediator between man and God", "Job 9:32–33", "1 Timothy 2:5", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 83, 397, [59]],
 ["The Resurrection predicted", "Job 19:23–27", "John 5:24–29", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 84, 229, [60]],
 ["The enmity of kings foreordained", "Psalm 2:1–3", "Acts 4:25–28", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 85, 328, [61]],
 ["To own the title, Anointed (Christ)", "Psalm 2:2", "John 1:41", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 86, 215, [62]],
 ["To own the title, Anointed (Christ)", "Psalm 2:2", "Acts 2:36", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 87, 320, [62]],
 ["His Character-Holiness", "Psalm 2:6", "John 8:46", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 88, 242, [63]],
 ["His Character-Holiness", "Psalm 2:6", "Revelation 3:7", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 89, 453, [63]],
 ["To own the title King", "Psalm 2:6", "Matthew 2:2", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 90, 13, [64]],
 ["Declared the Beloved Son", "Psalm 2:7", "Matthew 3:17", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 91, 24, [65]],
 ["Declared the Beloved Son", "Psalm 2:7", "Romans 1:4", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 92, 347, [65]],
 ["The Crucifixion and Resurrection intimated", "Psalm 2:7–8", "Acts 13:29–33", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 93, 335, [66]],
 ["Rule the nations with a rod of iron", "Psalm 2:8–9", "Revelation 2:27", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 94, 452, [67]],
 ["Rule the nations with a rod of iron", "Psalm 2:8–9", "Revelation 12:5", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 95, 457, [67]],
 ["Rule the nations with a rod of iron", "Psalm 2:8–9", "Revelation 19:15", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 96, 462, [67]],
 ["Life comes through faith in Him", "Psalm 2:12", "John 20:31", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 97, 309, [68]],
 ["The mouths of babes perfect His praise", "Psalm 8:2", "Matthew 21:16", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 98, 64, [69]],
 ["His humiliation and exaltation", "Psalm 8:5–6", "Hebrews 2:5–9", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 99, 408, [70]],
 ["Judge the world in righteousness", "Psalm 9:7–10", "Acts 17:31", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 100, 341, [71]],
 ["Was to arise from the dead", "Psalm 16:9–11", "John 20:9", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 101, 305, [73]],
 ["Hope beyond the grave", "Psalm 16:10", "Acts 2:29–32", "Prophecy", "Peter distinguishes David, whose tomb his listeners know, from the risen Christ whose body escaped corruption.", 102, 316],
 ["Was not to see corruption", "Psalm 16:10", "Acts 2:31", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 103, 318, [72]],
 ["Was not to see corruption", "Psalm 16:10", "Acts 13:35", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 104, 337, [72]],
 ["The resurrection predicted", "Psalm 17:15", "Luke 24:6", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 105, 197, [74]],
 ["The horn of salvation", "Psalm 18:2–3", "Luke 1:69–71", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 106, 153, [75]],
 ["Forsaken because of sins of others", "Psalm 22:1", "2 Corinthians 5:21", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 107, 366, [76]],
 ["\"My God, my God, why hast thou forsaken me?\"", "Psalm 22:1", "Matthew 27:46", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 108, 113, [77]],
 ["Darkness upon Calvary for three hours", "Psalm 22:2", "Matthew 27:45", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 109, 112, [78]],
 ["They shoot out the lip and shake the head", "Psalm 22:7", "Matthew 27:39–44", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 110, 108, [79]],
 ["\"He trusted in God, let Him deliver Him\"", "Psalm 22:8", "Matthew 27:43", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 111, 110, [80]],
 ["Born the Saviour", "Psalm 22:9–10", "Luke 2:7", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 112, 156, [81]],
 ["They seek His death", "Psalm 22:12–13", "John 19:6", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 113, 290, [82]],
 ["His blood poured out when they pierced His side", "Psalm 22:14", "John 19:34", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 114, 301, [83]],
 ["Suffered agony on Calvary", "Psalm 22:14–15", "Mark 15:34–37", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 115, 133, [84]],
 ["He thirsted", "Psalm 22:15", "John 19:28", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 116, 296, [85]],
 ["They pierced His hands and His feet", "Psalm 22:16", "John 19:34,37", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 117, 302, [86]],
 ["They pierced His hands and His feet", "Psalm 22:16", "John 20:27", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 118, 308, [86]],
 ["Stripped Him before the stares of men", "Psalm 22:17–18", "Luke 23:34–35", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 119, 188, [87]],
 ["Lots cast for his clothing", "Psalm 22:18", "John 19:23–24", "Prophecy", "John sees the psalmist’s words fulfilled when the soldiers divide Jesus’ clothes and draw lots for his coat.", 120, 295, [88]],
 ["He committed Himself to God", "Psalm 22:20–21", "Luke 23:46", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 121, 191, [89]],
 ["Satanic power bruising the Redeemer's heel", "Psalm 22:20–21", "Hebrews 2:14", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 122, 414, [90]],
 ["His Resurrection declared", "Psalm 22:22", "John 20:17", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 123, 306, [91]],
 ["He shall be the governor of the nations", "Psalm 22:27–28", "Colossians 1:16", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 124, 394, [92]],
 ["\"It is finished\"", "Psalm 22:31", "John 19:30", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 125, 297, [93]],
 ["\"It is finished\"", "Psalm 22:31", "Hebrews 10:10,12,14,18", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 126, 429, [93]],
 ["\"I am the Good Shepherd\"", "Psalm 23:1", "John 10:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 127, 249, [94]],
 ["\"I am the Good Shepherd\"", "Psalm 23:1", "1 Peter 2:25", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 128, 440, [94]],
 ["His exaltation predicted", "Psalm 24:3", "Acts 1:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 129, 312, [95]],
 ["His exaltation predicted", "Psalm 24:3", "Philippians 2:9", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 130, 391, [95]],
 ["His resurrection predicted", "Psalm 30:3", "Acts 2:32", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 131, 319, [96]],
 ["\"Into thy hands I commit my spirit\"", "Psalm 31:5", "Luke 23:46", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 132, 192, [97]],
 ["His acquaintances fled from Him", "Psalm 31:11", "Mark 14:50", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 133, 129, [98]],
 ["They took counsel to put Him to death", "Psalm 31:13", "Matthew 27:1", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 134, 90, [99]],
 ["They took counsel to put Him to death", "Psalm 31:13", "John 11:53", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 135, 254, [99]],
 ["\"He trusted in God, let Him deliver him\"", "Psalm 31:14–15", "Matthew 27:43", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 136, 111, [100]],
 ["Not a bone of Him broken", "Psalm 34:20", "John 19:31–36", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 137, 300, [101]],
 ["False witnesses rose up against Him", "Psalm 35:11", "Matthew 26:59", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 138, 85, [102]],
 ["He was hated without a cause", "Psalm 35:19", "John 15:25", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 139, 274, [103]],
 ["His friends stood afar off", "Psalm 38:11", "Luke 23:49", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 140, 194, [104]],
 ["Enemies try to entangle Him by craft", "Psalm 38:12", "Mark 14:1", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 141, 127, [105]],
 ["Enemies try to entangle Him by craft", "Psalm 38:12", "Matthew 22:15", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 142, 69, [105]],
 ["Silent before His accusers", "Psalm 38:12–13", "Matthew 27:12–14", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 143, 94, [106]],
 ["He went about doing good", "Psalm 38:20", "Acts 10:38", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 144, 333, [107]],
 ["The joy of His resurrection predicted", "Psalm 40:2–5", "John 20:20", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 145, 307, [108]],
 ["His delight-the will of the Father", "Psalm 40:6–8", "John 4:34", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 146, 226, [109]],
 ["His delight-the will of the Father", "Psalm 40:6–8", "Hebrews 10:5–10", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 147, 428, [109]],
 ["He was to preach the Righteousness in Israel", "Psalm 40:9", "Matthew 4:17", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 148, 27, [110]],
 ["Confronted by adversaries in the Garden", "Psalm 40:14", "John 18:4–6", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 149, 283, [111]],
 ["Betrayed by a familiar friend", "Psalm 41:9", "John 13:18", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 150, 269, [112]],
 ["Words of Grace come from His lips", "Psalm 45:2", "John 1:17", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 151, 208, [113]],
 ["Words of Grace come from His lips", "Psalm 45:2", "Luke 4:22", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 152, 174, [113]],
 ["To own the title, God or Elohim", "Psalm 45:6", "Hebrews 1:8", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 153, 404, [114]],
 ["A special anointing by the Holy Spirit", "Psalm 45:7", "Matthew 3:16", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 154, 21, [115]],
 ["A special anointing by the Holy Spirit", "Psalm 45:7", "Hebrews 1:9", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 155, 406, [115]],
 ["Called the Christ (Messiah or Anointed)", "Psalm 45:7–8", "Luke 2:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 156, 157, [116]],
 ["His name remembered forever", "Psalm 45:17", "Ephesians 1:20–21", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 157, 383, [117]],
 ["His name remembered forever", "Psalm 45:17", "Hebrews 1:8", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 158, 405, [117]],
 ["Betrayed by a friend, not an enemy", "Psalm 55:12–14", "John 13:18", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 159, 270, [118]],
 ["Unrepentant death of the Betrayer", "Psalm 55:15", "Matthew 27:3–5", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 160, 92, [119]],
 ["Unrepentant death of the Betrayer", "Psalm 55:15", "Acts 1:16–19", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 161, 315, [119]],
 ["To give gifts to men", "Psalm 68:18", "Ephesians 4:7–16", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 162, 386, [120]],
 ["Ascended into Heaven", "Psalm 68:18", "Luke 24:51", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 163, 200, [121]],
 ["Hated without a cause", "Psalm 69:4", "John 15:25", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 164, 275, [122]],
 ["A stranger to own brethren", "Psalm 69:8", "John 1:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 165, 202, [123]],
 ["A stranger to own brethren", "Psalm 69:8", "John 7:5", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 166, 237, [123]],
 ["Zeal for the temple", "Psalm 69:9", "John 2:15–17", "Reference", "After Jesus drives the traders out of the temple, his disciples remember the psalmist’s words about zeal for God’s house.", 167, 217],
 ["Zealous for the Lord's House", "Psalm 69:9", "John 2:17", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 168, 218, [124]],
 ["Messiah's anguish of soul before crucifixion", "Psalm 69:14–20", "Matthew 26:36–45", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 169, 80, [125]],
 ["\"My soul is exceeding sorrowful.\"", "Psalm 69:20", "Matthew 26:38", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 170, 82, [126]],
 ["Given vinegar in thirst", "Psalm 69:21", "Matthew 27:34", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 171, 104, [127]],
 ["The Saviour given and smitten by God", "Psalm 69:26", "John 17:4", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 172, 281, [128]],
 ["The Saviour given and smitten by God", "Psalm 69:26", "John 18:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 173, 284, [128]],
 ["Great persons were to visit Him", "Psalm 72:10–11", "Matthew 2:1–11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 174, 12, [129]],
 ["The corn of wheat to fall into the Ground", "Psalm 72:16", "John 12:24–25", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 175, 261, [130]],
 ["Belief on His name will produce offspring", "Psalm 72:17", "John 1:12–13", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 176, 205, [131]],
 ["All nations shall be blessed by Him", "Psalm 72:17", "Galatians 3:8", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 177, 371, [132]],
 ["All nations shall call Him blessed", "Psalm 72:17", "John 12:13", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 178, 257, [133]],
 ["All nations shall call Him blessed", "Psalm 72:17", "Revelation 5:8–12", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 179, 455, [133]],
 ["He would teach in parables", "Psalm 78:1–2", "Matthew 13:34–35", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 180, 49, [134]],
 ["To speak the Wisdom of God with authority", "Psalm 78:2", "Matthew 7:29", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 181, 29, [135]],
 ["The Man of God's right hand", "Psalm 80:17", "Mark 14:61–62", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 182, 131, [136]],
 ["The Suffering and Reproach of Calvary", "Psalm 88:1–18", "Matthew 27:26–50", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 183, 100, [137]],
 ["They stood afar off and watched", "Psalm 88:8", "Luke 23:49", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 184, 195, [138]],
 ["He calms the wind and the sea", "Psalm 89:9", "Matthew 8:26", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 185, 32, [139]],
 ["Firstborn", "Psalm 89:27", "Colossians 1:15,18", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 186, 393, [140]],
 ["Emmanuel to be higher than earthly kings", "Psalm 89:27", "Luke 1:32–33", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 187, 146, [141]],
 ["David's Seed, throne, kingdom endure forever", "Psalm 89:35–37", "Luke 1:32–33", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 188, 147, [142]],
 ["His character-Faithfulness", "Psalm 89:36–37", "Revelation 1:5", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 189, 447, [143]],
 ["His character-Faithfulness", "Psalm 89:36–37", "Revelation 19:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 190, 459, [143]],
 ["He is from everlasting (Micah 5:2)", "Psalm 90:2", "John 1:1", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 191, 201, [144]],
 ["Identified as Messianic; used to tempt Christ", "Psalm 91:11–12", "Luke 4:10–11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 192, 170, [145]],
 ["His exaltation predicted", "Psalm 97:9", "Acts 1:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 193, 313, [146]],
 ["His exaltation predicted", "Psalm 97:9", "Ephesians 1:20", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 194, 382, [146]],
 ["His character-Goodness", "Psalm 100:5", "Matthew 19:16–17", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 195, 57, [147]],
 ["The Suffering and Reproach of Calvary", "Psalm 102:1–11", "John 19:16–30", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 196, 294, [148]],
 ["Messiah is the Preexistent Son", "Psalm 102:25–27", "Hebrews 1:10–12", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 197, 407, [149]],
 ["Ridiculed", "Psalm 109:25", "Matthew 27:39", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 198, 107, [150]],
 ["The Lord at God’s right hand", "Psalm 110:1", "Mark 12:35–37", "Reference", "Jesus quotes David’s address to his Lord and asks how the Messiah can also be David’s son.", 199, 126],
 ["Son of David", "Psalm 110:1", "Matthew 22:42–43", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 200, 70, [151]],
 ["To ascend to the right-hand of the Father", "Psalm 110:1", "Mark 16:19", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 201, 135, [152]],
 ["David's son called Lord", "Psalm 110:1", "Matthew 22:44–45", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 202, 71, [153]],
 ["A priest like Melchizedek", "Psalm 110:4", "Hebrews 7:15–17", "Prophecy", "Hebrews quotes the oath in the psalm to explain how Jesus holds a lasting priesthood.", 203, 421],
 ["A priest after Melchizedek's order", "Psalm 110:4", "Hebrews 6:20", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 204, 419, [154]],
 ["His character-Compassionate, Gracious, et al", "Psalm 112:4", "Matthew 9:36", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 205, 35, [155]],
 ["Messiah's Resurrection assured", "Psalm 118:17–18", "Luke 24:5–7", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 206, 196, [156]],
 ["Messiah's Resurrection assured", "Psalm 118:17–18", "1 Corinthians 15:20", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 207, 362, [156]],
 ["The rejected stone", "Psalm 118:22", "Mark 12:10–12", "Reference", "Jesus quotes the psalm about builders rejecting the stone that becomes the cornerstone after telling the parable of the tenants.", 208, 125],
 ["The rejected stone is Head of the corner", "Psalm 118:22–23", "Matthew 21:42–43", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 209, 67, [157]],
 ["The Blessed One presented to Israel", "Psalm 118:26", "Matthew 21:9", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 210, 62, [158]],
 ["To come while Temple standing", "Psalm 118:26", "Matthew 21:12–15", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 211, 63, [159]],
 ["He was scourged", "Psalm 129:3", "Matthew 27:26", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 212, 98, [161]],
 ["The Seed of David (the fruit of His Body)", "Psalm 132:11", "Luke 1:32", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 213, 142, [160]],
 ["The Seed of David (the fruit of His Body)", "Psalm 132:11", "Acts 2:30", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 214, 317, [160]],
 ["The supremacy of David's Seed amazes kings", "Psalm 138:1–6", "Matthew 2:2–6", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 215, 14, [162]],
 ["The earthly ministry of Christ described", "Psalm 147:3,6", "Luke 4:18", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 216, 173, [163]],
 ["He will send the Spirit of God", "Proverbs 1:23", "John 16:7", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 217, 276, [164]],
 ["Foreordained from everlasting", "Proverbs 8:23", "Revelation 13:8", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 218, 458, [165]],
 ["Foreordained from everlasting", "Proverbs 8:23", "1 Peter 1:19–20", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 219, 435, [165]],
 ["The altogether lovely One", "Song of Solomon 5:16", "John 1:17", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 220, 209, [166]],
 ["He shall teach all nations", "Isaiah 2:3", "John 4:25", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 221, 224, [167]],
 ["He shall judge among the nations", "Isaiah 2:4", "John 5:22", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 222, 227, [168]],
 ["When Isaiah saw His glory", "Isaiah 6:1", "John 12:40–41", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 223, 266, [169]],
 ["The One Sent by God", "Isaiah 6:8", "John 12:38–45", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 224, 265, [170]],
 ["Parables fall on deaf ears", "Isaiah 6:9–10", "Matthew 13:13–15", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 225, 48, [171]],
 ["Blinded to Christ and deaf to His words", "Isaiah 6:9–12", "Acts 28:23–29", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 226, 344, [172]],
 ["A child called Immanuel", "Isaiah 7:14", "Matthew 1:22–23", "Prophecy", "Matthew reads the sign of Immanuel in Isaiah in light of the birth of Jesus.", 227, 9],
 ["To be born of a virgin", "Isaiah 7:14", "Luke 1:35", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 228, 151, [173]],
 ["To be Emmanuel-God with us", "Isaiah 7:14", "Matthew 1:18–23", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 229, 6, [174]],
 ["To be Emmanuel-God with us", "Isaiah 7:14", "1 Timothy 3:16", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 230, 398, [174]],
 ["Called Emmanuel", "Isaiah 8:8", "Matthew 1:23", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 231, 10, [175]],
 ["A stone of stumbling, a Rock of offense", "Isaiah 8:14", "1 Peter 2:8", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 232, 436, [176]],
 ["Light in Galilee", "Isaiah 9:1–2", "Matthew 4:13–16", "Prophecy", "Matthew pairs Jesus’ move to Capernaum with Isaiah’s image of light dawning on people in darkness in the northern lands.", 233, 26],
 ["His ministry to begin in Galilee", "Isaiah 9:1–2", "Matthew 4:12–17", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 234, 25, [177]],
 ["A child born-Humanity", "Isaiah 9:6", "Luke 1:31", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 235, 137, [178]],
 ["A Son given-Deity", "Isaiah 9:6", "Luke 1:32", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 236, 143, [179]],
 ["A Son given-Deity", "Isaiah 9:6", "John 1:14", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 237, 207, [179]],
 ["A Son given-Deity", "Isaiah 9:6", "1 Timothy 3:16", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 238, 399, [179]],
 ["Declared to be the Son of God with power", "Isaiah 9:6", "Romans 1:3–4", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 239, 346, [180]],
 ["The Wonderful One, Peleh", "Isaiah 9:6", "Luke 4:22", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 240, 175, [181]],
 ["The Counsellor, Yaatz", "Isaiah 9:6", "Matthew 13:54", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 241, 50, [182]],
 ["The Mighty God, El Gibor", "Isaiah 9:6", "1 Corinthians 1:24", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 242, 358, [183]],
 ["The Mighty God, El Gibor", "Isaiah 9:6", "Titus 2:13", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 243, 401, [183]],
 ["The Everlasting Father, Avi Adth", "Isaiah 9:6", "John 8:58", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 244, 245, [184]],
 ["The Everlasting Father, Avi Adth", "Isaiah 9:6", "John 10:30", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 245, 251, [184]],
 ["The Prince of Peace, Sar Shalom", "Isaiah 9:6", "John 16:33", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 246, 278, [185]],
 ["Inherits the throne of David", "Isaiah 9:7", "Luke 1:32", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 247, 144, [186]],
 ["His Character-Just", "Isaiah 9:7", "John 5:30", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 248, 230, [187]],
 ["No end to his Government, Throne, and kingdom", "Isaiah 9:7", "Luke 1:33", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 249, 148, [188]],
 ["Called a Nazarene-the Branch, Netzer", "Isaiah 11:1", "Matthew 2:23", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 250, 19, [189]],
 ["A rod out of Jesse-Son of Jesse", "Isaiah 11:1", "Luke 3:23,32", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 251, 165, [190]],
 ["Anointed One by the Spirit", "Isaiah 11:2", "Matthew 3:16–17", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 252, 22, [191]],
 ["Anointed One by the Spirit", "Isaiah 11:2", "Acts 10:38", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 253, 334, [191]],
 ["His Character-Wisdom, Knowledge, et al", "Isaiah 11:2", "Colossians 2:3", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 254, 396, [192]],
 ["He would know their thoughts", "Isaiah 11:3", "Luke 6:8", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 255, 179, [193]],
 ["He would know their thoughts", "Isaiah 11:3", "John 2:25", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 256, 219, [193]],
 ["Judge in righteousness", "Isaiah 11:4", "Acts 17:31", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 257, 342, [194]],
 ["Judges with the sword of His mouth", "Isaiah 11:4", "Revelation 2:16", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 258, 451, [195]],
 ["Judges with the sword of His mouth", "Isaiah 11:4", "Revelation 19:11,15", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 259, 461, [195]],
 ["Character: Righteous & Faithful", "Isaiah 11:5", "Revelation 19:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 260, 460, [196]],
 ["The Gentiles seek Him", "Isaiah 11:10", "John 12:18–21", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 261, 259, [197]],
 ["Called Jesus-Yeshua", "Isaiah 12:2", "Matthew 1:21", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 262, 7, [198]],
 ["The One given all authority to govern", "Isaiah 22:22", "Revelation 3:7", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 263, 454, [199]],
 ["The Resurrection predicted", "Isaiah 25:8", "1 Corinthians 15:54", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 264, 363, [200]],
 ["His power of Resurrection predicted", "Isaiah 26:19", "Matthew 27:50–54", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 265, 115, [201]],
 ["The Messiah is the precious corner stone", "Isaiah 28:16", "Acts 4:11–12", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 266, 326, [202]],
 ["The Sure Foundation", "Isaiah 28:16", "1 Corinthians 3:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 267, 359, [203]],
 ["The Sure Foundation", "Isaiah 28:16", "Matthew 16:18", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 268, 54, [203]],
 ["He indicated hypocritical obedience to His Word", "Isaiah 29:13", "Matthew 15:7–9", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 269, 51, [204]],
 ["The wise are confounded by the Word", "Isaiah 29:14", "1 Corinthians 1:18–31", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 270, 357, [205]],
 ["A Refuge-A man shall be a hiding place", "Isaiah 32:2", "Matthew 23:37", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 271, 74, [206]],
 ["He will come and save you", "Isaiah 35:4", "Matthew 1:21", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 272, 8, [207]],
 ["To have a ministry of miracles", "Isaiah 35:5–6", "Matthew 11:2–6", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 273, 37, [208]],
 ["Preceded by forerunner", "Isaiah 40:3–4", "John 1:23", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 274, 210, [209]],
 ["\"Behold your God.\"", "Isaiah 40:9", "John 1:36", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 275, 214, [210]],
 ["\"Behold your God.\"", "Isaiah 40:9", "John 19:14", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 276, 292, [210]],
 ["He will come to reward", "Isaiah 40:10", "Revelation 22:12", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 277, 463, [211]],
 ["A shepherd-compassionate life-giver", "Isaiah 40:11", "John 10:10–18", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 278, 248, [212]],
 ["The Servant-as a faithful, patient redeemer", "Isaiah 42:1–4", "Matthew 12:18–21", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 279, 44, [213]],
 ["His is a worldwide compassion", "Isaiah 42:1,6", "Matthew 28:19–20", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 280, 120, [218]],
 ["Meek and lowly", "Isaiah 42:2", "Matthew 11:28–30", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 281, 41, [214]],
 ["He brings hope for the hopeless", "Isaiah 42:3", "Matthew 12:14–21", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 282, 43, [215]],
 ["He brings hope for the hopeless", "Isaiah 42:3", "John 4:1–54", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 283, 223, [215]],
 ["The nations shall wait on His teachings", "Isaiah 42:4", "John 12:20–26", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 284, 260, [216]],
 ["The Light (salvation) of the Gentiles", "Isaiah 42:6", "Luke 2:32", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 285, 161, [217]],
 ["Blind eyes opened.", "Isaiah 42:7", "John 9:25–38", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 286, 247, [219]],
 ["He is the only Saviour.", "Isaiah 43:11", "Acts 4:12", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 287, 327, [220]],
 ["He will send the Spirit of God", "Isaiah 44:3", "John 16:7,13", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 288, 277, [221]],
 ["He is Lord and Saviour", "Isaiah 45:21–25", "Philippians 3:20", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 289, 392, [222]],
 ["He is Lord and Saviour", "Isaiah 45:21–25", "Titus 2:13", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 290, 402, [222]],
 ["He will be the Judge", "Isaiah 45:23", "John 5:22", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 291, 228, [223]],
 ["He will be the Judge", "Isaiah 45:23", "Romans 14:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 292, 356, [223]],
 ["Declares things not yet done", "Isaiah 46:9–10", "John 13:19", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 293, 271, [224]],
 ["The First and the Last", "Isaiah 48:12", "John 1:30", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 294, 213, [225]],
 ["The First and the Last", "Isaiah 48:12", "Revelation 1:8,17", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 295, 449, [225]],
 ["He came as a Teacher", "Isaiah 48:16–17", "John 3:2", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 296, 220, [226]],
 ["Called from the womb-His humanity", "Isaiah 49:1", "Matthew 1:18", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 297, 4, [227]],
 ["A Servant from the womb.", "Isaiah 49:5", "Luke 1:31", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 298, 138, [228]],
 ["A Servant from the womb.", "Isaiah 49:5", "Philippians 2:7", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 299, 390, [228]],
 ["He will restore Israel", "Isaiah 49:6", "Acts 3:19–21", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 300, 322, [229]],
 ["He will restore Israel", "Isaiah 49:6", "Acts 15:16–17", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 301, 340, [229]],
 ["He is Salvation for Israel", "Isaiah 49:6", "Luke 2:29–32", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 302, 160, [230]],
 ["He is the Light of the Gentiles", "Isaiah 49:6", "John 8:12", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 303, 239, [231]],
 ["He is the Light of the Gentiles", "Isaiah 49:6", "Acts 13:47", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 304, 338, [231]],
 ["He is Salvation unto the ends of the earth", "Isaiah 49:6", "Acts 15:7–18", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 305, 339, [232]],
 ["He is despised of the Nation", "Isaiah 49:7", "John 1:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 306, 203, [233]],
 ["He is despised of the Nation", "Isaiah 49:7", "John 8:48–49", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 307, 243, [233]],
 ["He is despised of the Nation", "Isaiah 49:7", "John 19:14–15", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 308, 293, [233]],
 ["Heaven is clothed in black at His humiliation", "Isaiah 50:3", "Luke 23:44–45", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 309, 190, [234]],
 ["He is a learned counselor for the weary", "Isaiah 50:4", "Matthew 7:29", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 310, 30, [235]],
 ["He is a learned counselor for the weary", "Isaiah 50:4", "Matthew 11:28–29", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 311, 40, [235]],
 ["The Servant bound willingly to obedience", "Isaiah 50:5", "Matthew 26:39", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 312, 83, [236]],
 ["\"I gave my back to the smiters.\"", "Isaiah 50:6", "Matthew 27:26", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 313, 99, [237]],
 ["He was smitten on the cheeks", "Isaiah 50:6", "Matthew 26:67", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 314, 87, [238]],
 ["He was spat upon", "Isaiah 50:6", "Matthew 27:30", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 315, 102, [239]],
 ["Published good tidings upon mountains", "Isaiah 52:7", "Matthew 5:12", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 316, 28, [240]],
 ["Published good tidings upon mountains", "Isaiah 52:7", "Matthew 15:29", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 317, 52, [240]],
 ["Published good tidings upon mountains", "Isaiah 52:7", "Matthew 28:16", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 318, 117, [240]],
 ["The Servant exalted", "Isaiah 52:13", "Acts 1:8–11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 319, 310, [241]],
 ["The Servant exalted", "Isaiah 52:13", "Ephesians 1:19–22", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 320, 381, [241]],
 ["The Servant exalted", "Isaiah 52:13", "Philippians 2:5–9", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 321, 388, [241]],
 ["The Servant shockingly abused", "Isaiah 52:14", "Luke 18:31–34", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 322, 180, [242]],
 ["The Servant shockingly abused", "Isaiah 52:14", "Matthew 26:67–68", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 323, 88, [242]],
 ["Nations startled by message of the Servant", "Isaiah 52:15", "Luke 18:31–34", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 324, 181, [243]],
 ["Nations startled by message of the Servant", "Isaiah 52:15", "Matthew 26:67–68", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 325, 89, [243]],
 ["His blood shed sprinkles nations", "Isaiah 52:15", "Hebrews 9:13–14", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 326, 425, [244]],
 ["His blood shed sprinkles nations", "Isaiah 52:15", "Revelation 1:5", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 327, 448, [244]],
 ["His people would not believe Him", "Isaiah 53:1", "John 12:37–38", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 328, 264, [245]],
 ["Appearance of an ordinary man", "Isaiah 53:2", "Philippians 2:6–8", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 329, 389, [246]],
 ["Despised", "Isaiah 53:3", "Luke 4:28–29", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 330, 176, [247]],
 ["Rejected", "Isaiah 53:3", "Matthew 27:21–23", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 331, 97, [248]],
 ["Great sorrow and grief", "Isaiah 53:3", "Matthew 26:37–38", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 332, 81, [249]],
 ["Great sorrow and grief", "Isaiah 53:3", "Luke 19:41", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 333, 183, [249]],
 ["Great sorrow and grief", "Isaiah 53:3", "Hebrews 4:15", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 334, 417, [249]],
 ["Men hide from being associated with Him", "Isaiah 53:3", "Mark 14:50–52", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 335, 130, [250]],
 ["Bearing our infirmities", "Isaiah 53:4", "Matthew 8:16–17", "Prophecy", "Matthew invokes Isaiah’s servant as he describes Jesus healing the sick who are brought to him.", 336, 31, [251]],
 ["Thought to be cursed by God", "Isaiah 53:4", "Matthew 26:66", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 337, 86, [252]],
 ["Thought to be cursed by God", "Isaiah 53:4", "Matthew 27:41–43", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 338, 109, [252]],
 ["Bears penalty for mankind's iniquities", "Isaiah 53:5", "2 Corinthians 5:21", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 339, 367, [253]],
 ["Bears penalty for mankind's iniquities", "Isaiah 53:5", "Hebrews 2:9", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 340, 409, [253]],
 ["His sacrifice provides peace between man and God", "Isaiah 53:5", "Colossians 1:20", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 341, 395, [254]],
 ["His sacrifice would heal man of sin", "Isaiah 53:5", "1 Peter 2:24", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 342, 438, [255]],
 ["He would be the sin-bearer for all mankind", "Isaiah 53:6", "1 John 2:2", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 343, 443, [256]],
 ["He would be the sin-bearer for all mankind", "Isaiah 53:6", "1 John 4:10", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 344, 446, [256]],
 ["God's will that He bear sin for all mankind", "Isaiah 53:6", "Galatians 1:4", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 345, 369, [257]],
 ["Oppressed and afflicted", "Isaiah 53:7", "Matthew 27:27–31", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 346, 101, [258]],
 ["Silent before his accusers", "Isaiah 53:7", "Matthew 27:12–14", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 347, 95, [259]],
 ["Sacrificial lamb", "Isaiah 53:7", "John 1:29", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 348, 212, [260]],
 ["Sacrificial lamb", "Isaiah 53:7", "1 Peter 1:18–19", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 349, 433, [260]],
 ["The suffering servant", "Isaiah 53:7–8", "Acts 8:32–35", "Prophecy", "An Ethiopian official asks whom Isaiah describes. Philip begins with the passage about the suffering servant and tells him about Jesus.", 350, 332],
 ["Confined and persecuted", "Isaiah 53:8", "Matthew 26:47–75", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 351, 84, [261]],
 ["Confined and persecuted", "Isaiah 53:8", "Matthew 27:1–31", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 352, 91, [261]],
 ["He would be judged", "Isaiah 53:8", "John 18:13–22", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 353, 287, [262]],
 ["Killed", "Isaiah 53:8", "Matthew 27:35", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 354, 106, [263]],
 ["Dies for the sins of the world", "Isaiah 53:8", "1 John 2:2", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 355, 444, [264]],
 ["Buried in a rich man's grave", "Isaiah 53:9", "Matthew 27:57", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 356, 116, [265]],
 ["Innocent and had done no violence", "Isaiah 53:9", "Luke 23:41", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 357, 189, [266]],
 ["Innocent and had done no violence", "Isaiah 53:9", "John 18:38", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 358, 289, [266]],
 ["No deceit in his mouth", "Isaiah 53:9", "1 Peter 2:22", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 359, 437, [267]],
 ["God's will that He die for mankind", "Isaiah 53:10", "John 18:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 360, 285, [268]],
 ["An offering for sin", "Isaiah 53:10", "Matthew 20:28", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 361, 58, [269]],
 ["An offering for sin", "Isaiah 53:10", "Galatians 3:13", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 362, 373, [269]],
 ["Resurrected and live forever", "Isaiah 53:10", "Romans 6:9", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 363, 352, [270]],
 ["He would prosper", "Isaiah 53:10", "John 17:1–5", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 364, 279, [271]],
 ["God fully satisfied with His suffering", "Isaiah 53:11", "John 12:27", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 365, 262, [272]],
 ["God's servant would justify man", "Isaiah 53:11", "Romans 5:8–9,18–19", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 366, 350, [273]],
 ["The sin-bearer for all mankind", "Isaiah 53:11", "Hebrews 9:28", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 367, 427, [274]],
 ["Numbered with transgressors", "Isaiah 53:12", "Luke 22:37", "Prophecy", "Before his arrest, Jesus quotes Isaiah’s words about being counted among transgressors and applies them to himself.", 368, 186, [277]],
 ["Exalted by God because of his sacrifice", "Isaiah 53:12", "Matthew 28:18", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 369, 119, [275]],
 ["He would give up his life to save mankind", "Isaiah 53:12", "Luke 23:46", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 370, 193, [276]],
 ["Numbered with the transgressors", "Isaiah 53:12", "Mark 15:27–28", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 371, 132, [277]],
 ["Sin-bearer for all mankind", "Isaiah 53:12", "1 Peter 2:24", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 372, 439, [278]],
 ["Intercede to God in behalf of mankind", "Isaiah 53:12", "Luke 23:34", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 373, 187, [279]],
 ["Intercede to God in behalf of mankind", "Isaiah 53:12", "Romans 8:34", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 374, 353, [279]],
 ["Resurrected by God", "Isaiah 55:3", "Acts 13:34", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 375, 336, [280]],
 ["A witness", "Isaiah 55:4", "John 18:37", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 376, 288, [281]],
 ["He is a leader and commander", "Isaiah 55:4", "Hebrews 2:10", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 377, 412, [282]],
 ["God would glorify Him", "Isaiah 55:5", "Acts 3:13", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 378, 321, [283]],
 ["Intercessor between man and God", "Isaiah 59:16", "Matthew 10:32", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 379, 36, [284]],
 ["He would come to provide salvation", "Isaiah 59:16", "John 6:40", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 380, 235, [285]],
 ["He would come to Zion as their Redeemer", "Isaiah 59:20", "Luke 2:38", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 381, 162, [286]],
 ["He would shew light to the Gentiles", "Isaiah 60:1–3", "Acts 26:23", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 382, 343, [287]],
 ["The Spirit of God upon him", "Isaiah 61:1", "Matthew 3:16–17", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 383, 23, [288]],
 ["The Messiah would preach the good news", "Isaiah 61:1", "Luke 4:16–21", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 384, 171, [289]],
 ["Provide freedom from the bondage of sin", "Isaiah 61:1", "John 8:31–36", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 385, 241, [290]],
 ["Good news for the poor", "Isaiah 61:1–2", "Luke 4:17–21", "Prophecy", "Jesus reads from Isaiah in the synagogue at Nazareth and tells his listeners that the scripture is fulfilled in their hearing.", 386, 172],
 ["Proclaim a period of grace", "Isaiah 61:1–2", "Galatians 4:4–5", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 387, 379, [291]],
 ["Conspiracy to kill Jesus", "Jeremiah 11:21", "John 7:1", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 388, 236, [292]],
 ["Conspiracy to kill Jesus", "Jeremiah 11:21", "Matthew 21:38", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 389, 65, [292]],
 ["Descendant of David", "Jeremiah 23:5–6", "Luke 3:23–31", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 390, 163, [293]],
 ["The Messiah would be both God and Man", "Jeremiah 23:5–6", "John 13:13", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 391, 268, [294]],
 ["The Messiah would be both God and Man", "Jeremiah 23:5–6", "1 Timothy 3:16", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 392, 400, [294]],
 ["Rachel weeping", "Jeremiah 31:15", "Matthew 2:16–18", "Reference", "Matthew recalls Rachel’s lament in Jeremiah to give voice to the grief of families in Bethlehem after Herod orders the children killed.", 393, 18],
 ["Born of a virgin", "Jeremiah 31:22", "Matthew 1:18–20", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 394, 5, [295]],
 ["The Messiah would be the new covenant", "Jeremiah 31:31", "Matthew 26:28", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 395, 78, [296]],
 ["Descendant of David", "Jeremiah 33:14–15", "Luke 3:23–31", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 396, 164, [297]],
 ["Descendant of David", "Ezekiel 34:23–24", "Matthew 1:1", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 397, 2, [298]],
 ["Descendant of David", "Ezekiel 37:24–25", "Luke 1:31–33", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 398, 139, [299]],
 ["The Stone that shall break the kingdoms", "Daniel 2:44–45", "Matthew 21:44", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 399, 68, [300]],
 ["He would ascend into heaven", "Daniel 7:13–14", "Acts 1:9–11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 400, 311, [301]],
 ["Highly exalted", "Daniel 7:13–14", "Ephesians 1:20–22", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 401, 384, [302]],
 ["His dominion would be everlasting", "Daniel 7:13–14", "Luke 1:31–33", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 402, 140, [303]],
 ["To make an end to sins", "Daniel 9:24", "Galatians 1:3–5", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 403, 368, [304]],
 ["To make reconciliation for iniquity", "Daniel 9:24", "Romans 5:10", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 404, 351, [305]],
 ["To make reconciliation for iniquity", "Daniel 9:24", "2 Corinthians 5:18–21", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 405, 365, [305]],
 ["He would be holy", "Daniel 9:24", "Luke 1:35", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 406, 152, [306]],
 ["His announcement", "Daniel 9:25", "John 12:12–13", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 407, 255, [307]],
 ["Cut off", "Daniel 9:26", "Matthew 16:21", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 408, 55, [308]],
 ["Cut off", "Daniel 9:26", "Matthew 21:38–39", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 409, 66, [308]],
 ["Die for the sins of the world", "Daniel 9:26", "Hebrews 2:9", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 410, 410, [309]],
 ["Killed before the destruction of the temple", "Daniel 9:26", "Matthew 27:50–51", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 411, 114, [310]],
 ["Messiah in a glorified state", "Daniel 10:5–6", "Revelation 1:13–16", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 412, 450, [311]],
 ["Called out of Egypt", "Hosea 11:1", "Matthew 2:14–15", "Typology", "Hosea remembers Israel’s exodus as the calling of God’s son. Matthew hears that history echoed in the child Jesus’ journey through Egypt.", 413, 16],
 ["He would be called out of Egypt", "Hosea 11:1", "Matthew 2:15", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 414, 17, [312]],
 ["He would defeat death", "Hosea 13:14", "1 Corinthians 15:55–57", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 415, 364, [313]],
 ["Offer salvation to all mankind", "Joel 2:32", "Romans 10:9–13", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 416, 355, [314]],
 ["The sign of Jonah", "Jonah 1:17", "Matthew 12:39–40", "Typology", "Jesus compares Jonah’s three days in the fish with the time the Son of Man will spend in the earth.", 417, 45],
 ["Death and resurrection of Christ", "Jonah 1:17", "Matthew 12:40", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 418, 46, [315]],
 ["Death and resurrection of Christ", "Jonah 1:17", "Matthew 16:4", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 419, 53, [315]],
 ["The ruler from Bethlehem", "Micah 5:2", "Matthew 2:4–6", "Prophecy", "When Herod asks where the Messiah will be born, the chief priests and scribes point to Bethlehem.", 420, 15],
 ["Born in Bethlehem", "Micah 5:2", "Matthew 2:1–6", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 421, 11, [316]],
 ["Ruler in Israel", "Micah 5:2", "Luke 1:33", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 422, 149, [317]],
 ["From everlasting", "Micah 5:2", "John 8:58", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 423, 246, [318]],
 ["He would visit the second Temple", "Haggai 2:6–9", "Luke 2:27–32", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 424, 158, [319]],
 ["Descendant of Zerubbabel", "Haggai 2:23", "Luke 2:27–32", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 425, 159, [320]],
 ["God's servant", "Zechariah 3:8", "John 17:4", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 426, 282, [321]],
 ["Priest and King", "Zechariah 6:12–13", "Hebrews 8:1", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 427, 423, [322]],
 ["A king riding on a donkey", "Zechariah 9:9", "Matthew 21:4–5", "Prophecy", "Matthew relates Jesus’ entry into Jerusalem to Zechariah’s description of a humble king arriving on a donkey.", 428, 59],
 ["Greeted with rejoicing in Jerusalem", "Zechariah 9:9", "Matthew 21:8–10", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 429, 61, [323]],
 ["Beheld as King", "Zechariah 9:9", "John 12:12–13", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 430, 256, [324]],
 ["The Messiah would be just", "Zechariah 9:9", "John 5:30", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 431, 231, [325]],
 ["The Messiah would bring salvation", "Zechariah 9:9", "Luke 19:10", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 432, 182, [326]],
 ["The Messiah would be humble", "Zechariah 9:9", "Matthew 11:29", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 433, 42, [327]],
 ["Presented to Jerusalem riding on a donkey", "Zechariah 9:9", "Matthew 21:6–9", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 434, 60, [328]],
 ["The cornerstone", "Zechariah 10:4", "Ephesians 2:20", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 435, 385, [329]],
 ["At His coming, Israel to have unfit leaders", "Zechariah 11:4–6", "Matthew 23:1–4", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 436, 72, [330]],
 ["Rejection causes God to remove His protection", "Zechariah 11:4–6", "Luke 19:41–44", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 437, 184, [331]],
 ["Rejected in favor of another king", "Zechariah 11:4–6", "John 19:13–15", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 438, 291, [332]],
 ["Ministry to \"poor,\" the believing remnant", "Zechariah 11:7", "Matthew 9:35–36", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 439, 34, [333]],
 ["Unbelief forces Messiah to reject them", "Zechariah 11:8", "Matthew 23:33", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 440, 73, [334]],
 ["Despised", "Zechariah 11:8", "Matthew 27:20", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 441, 96, [335]],
 ["Stops ministering to those who rejected Him", "Zechariah 11:9", "Matthew 13:10–11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 442, 47, [336]],
 ["Rejection causes God to remove protection", "Zechariah 11:10–11", "Luke 19:41–44", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 443, 185, [337]],
 ["The Messiah would be God", "Zechariah 11:10–11", "John 14:7", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 444, 272, [338]],
 ["Betrayed for thirty pieces of silver", "Zechariah 11:12–13", "Matthew 26:14–15", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 445, 75, [339, 340]],
 ["Thirty pieces of silver cast in the house of the Lord", "Zechariah 11:12–13", "Matthew 27:3–5", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 446, 93, [341]],
 ["The Messiah would be God", "Zechariah 11:12–13", "John 12:45", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 447, 267, [342]],
 ["They shall look on the pierced one", "Zechariah 12:10", "John 19:34–37", "Prophecy", "After describing the spear wound in Jesus’ side, John quotes the passage about looking on the one who was pierced.", 448, 303, [343]],
 ["The Messiah would be both God and man", "Zechariah 12:10", "John 10:30", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 449, 252, [344]],
 ["The Messiah would be rejected", "Zechariah 12:10", "John 1:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 450, 204, [345]],
 ["The scattered flock", "Zechariah 13:7", "Mark 14:27–28", "Prophecy", "Jesus quotes the striking of the shepherd to explain why his disciples will scatter, then promises to meet them again in Galilee.", 451, 128],
 ["God's will He die for mankind", "Zechariah 13:7", "John 18:11", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 452, 286, [346]],
 ["Both God and man", "Zechariah 13:7", "John 14:9", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 453, 273, [348]],
 ["Israel scattered as a result of rejecting Him", "Zechariah 13:7", "Matthew 26:31–56", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 454, 79, [349]],
 ["He would return to the Mt. of Olives", "Zechariah 14:4", "Acts 1:11–12", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 455, 314, [350]],
 ["The messenger ahead", "Malachi 3:1", "Matthew 11:9–10", "Reference", "Speaking about John the Baptist, Jesus quotes the promise of a messenger sent ahead to prepare the way.", 456, 38],
 ["Messenger to prepare the way for Messiah", "Malachi 3:1", "Mark 1:1–8", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 457, 121, [351]],
 ["Sudden appearance at the temple", "Malachi 3:1", "Mark 11:15–16", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 458, 124, [352]],
 ["Messenger of the new covenant", "Malachi 3:1", "Luke 4:43", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 459, 177, [353]],
 ["The God who changes not", "Malachi 3:6", "Hebrews 13:8", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 460, 431, [354]],
 ["Forerunner in spirit of Elijah", "Malachi 4:5", "Matthew 3:1–3", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 461, 20, [355]],
 ["Forerunner in spirit of Elijah", "Malachi 4:5", "Matthew 11:10–14", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 462, 39, [355]],
 ["Forerunner in spirit of Elijah", "Malachi 4:5", "Matthew 17:11–13", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 463, 56, [355]],
 ["Forerunner would turn many to righteousness", "Malachi 4:6", "Luke 1:16–17", "Catalog reading", "According to the Scriptures pairs these passages in its Christian messianic reading.", 464, 136, [356]]
];
const get = id => document.getElementById(id);
const dialog = document.querySelector('dialog');
const pageSize = 24;
let currentPage = 0;
let view = 'Rainbow';
let matches = [];
const normalize = text => text.toLowerCase().replace(/[–—]/g, '-').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
const book = ref => ref.slice(0, ref.lastIndexOf(' '));

// Cache the search index once. Both reference ranges and the edition's verse text are searchable.
const index = links.map(([title, old, newer, type, note]) =>
  normalize([title, old, newer, type, note, passages[old], passages[newer]].join(' '))
);
function node(tag, text, className) {
  const item = document.createElement(tag);
  item.textContent = text;
  if (className) item.className = className;
  return item;
}
function source(label, url) {
  const anchor = node('a', label);
  anchor.href = url;
  return anchor;
}
// Reviewed against the paired texts. A catalog citation alone does not establish a quotation.
const reviewed = new Map();
for (const [label, titles] of Object.entries({
  'Fulfillment statement': ['Lots cast for his clothing','A child called Immanuel','Light in Galilee','Bearing our infirmities','Numbered with transgressors','Good news for the poor','Rachel weeping','Called out of Egypt','A king riding on a donkey','The Passover lamb'],
  'Explicit quotation': ['Bread in the wilderness','The prophet like Moses','Zeal for the temple','The Lord at God’s right hand','A priest like Melchizedek','The rejected stone','The suffering servant','The ruler from Bethlehem','They shall look on the pierced one','The scattered flock','The messenger ahead'],
  'Explicit comparison': ['Lifted up in the wilderness','The sign of Jonah'],
  'Apostolic interpretation': ['The promise to Abraham','Hope beyond the grave']
})) {
  for (const title of titles) reviewed.set(title,label);
}
const evidenceOf = row => row[3]==='Catalog reading' ? 'Catalog interpretation' : reviewed.get(row[0]) || 'Awaiting review';
const chapterOf = ref => ref.split(':')[0];
const pairKey = row => row[1]+'~'+row[2];
for (const chapter of new Set([...links.map(row=>row[1]), ...[...links].sort((a,b)=>a[6]-b[6]).map(row=>row[2])].map(chapterOf))) {
  get('chapter').add(new Option(chapter,chapter));
}
for (const label of new Set(links.map(evidenceOf))) get('evidence').add(new Option(label,label));
function address(chapter,pair) {
  const url = new URL(location.href);
  url.hash = '';
  for(const [key,value] of [['chapter',chapter],['pair',pair]]) {
    if(value) url.searchParams.set(key,value);
    else url.searchParams.delete(key);
  }
  return url;
}
function follow(chapter) {
  get('chapter').value=chapter;
  get('search').value=get('filter').value=get('evidence').value='';
  if(dialog.open) dialog.close();
  history.pushState(null,'',address(chapter,''));
  filter();
  get('chapter').focus();
}
function openLink(i, updateUrl=true) {
  const [title, old, newer, type, note, , , citations] = links[i];
  const heading = node('h2', title);
  heading.id = 'detailTitle';
  // Insert source material as plain text, including literal brackets and ampersands.
  get('detail').replaceChildren(node('small', type), heading, node('strong',evidenceOf(links[i])), node('p', note));
  const comparison=node('div','','comparison');
  get('detail').append(comparison);
  for (const ref of [old, newer]) {
    const column=node('section','');
    const chapter=chapterOf(ref);
    const button=node('button','Follow '+chapter);
    button.onclick=()=>follow(chapter);
    column.append(node('h3',ref),node('blockquote',passages[ref]),button);
    comparison.append(column);
  }
  get('detail').append(source('Jesus Centric KJV · edition text', 'https://github.com/evalrjcom/jesus-centric-kjv/blob/89b0521f84ff8bfe6570015887d1556ebcb4b1d3/docs/jesus_centric_kjv_all66.txt'));
  if (citations?.length) get('detail').append(source('According to the Scriptures · ' + citations.map(n => '#' + n).join(', '), 'https://www.accordingtothescriptures.org/prophecy/353prophecies.html'));
  const permalink=address(get('chapter').value,pairKey(links[i]));
  get('detail').append(source('Permalink to this comparison',permalink.href));
  if(updateUrl) history.pushState(null,'',permalink);
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
// Equal references share endpoints even when several catalog entries cite them.
function positions(field, rank) {
  const refs = [...new Set([...links].sort((a,b) => a[rank] - b[rank]).map(row => row[field]))];
  return new Map(refs.map((ref, i) => [ref, i / Math.max(1, refs.length - 1)]));
}
const origins = positions(1, 5);
const destinations = positions(2, 6);
function svg(tag, attrs, text) {
  const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
  if (text !== undefined) element.textContent = text;
  return element;
}
function draw() {
  const matrix = view === 'Matrix';
  const columns = [...new Set([...destinations.keys()].map(book))];
  const width = matrix ? 190 + columns.length * 120 : 1100;
  const map = get('map');
  const fragment = document.createDocumentFragment();
  map.setAttribute('viewBox', '0 0 ' + width + ' ' + (matrix ? 48 + matches.length * 24 : 266));
  map.style.minWidth = matrix && matches.length ? width + 'px' : '';
  map.hidden = !matches.length;
  get('chartScroll').hidden = !matches.length;
  document.querySelector('.axis').hidden = matrix || !matches.length;
  get('chartScroll').classList.toggle('matrix', matrix);
  if (matrix) columns.forEach((name,j) => fragment.append(svg('text', {x:190+j*120,y:18},name)));
  matches.forEach((i,row) => {
    const [, old, newer] = links[i];
    const a = origins.get(old), b = destinations.get(newer);
    const x = 18 + a*440, y = 618 + b*455;
    const color = 'hsl(' + (340 + a*300) + ' 82% 72%)';
    const group = svg('g', {'data-index':i});
    group.append(svg('title',{},old+' → '+newer));
    if (matrix) {
      const left = 190 + columns.indexOf(book(newer))*120, top = 32+row*24;
      group.append(svg('text',{x:12,y:top+15},old),svg('rect',{x:left,y:top,width:108,height:20,rx:3,fill:color}),svg('text',{x:left+6,y:top+15,fill:'#15201b'},newer.split(' ').pop()));
    } else {
      const path = view === 'Rainbow' ? 'M '+x+' 246 A '+(y-x)/2+' '+(y-x)*0.215+' 0 0 1 '+y+' 246' : 'M '+x+' 204 C '+x+' 60 '+y+' 216 '+y+' 65';
      group.append(svg('path',{d:path,fill:'none',stroke:color,'stroke-width':matches.length<40?2.5:1.2,opacity:.78}));
      if(view==='Network') for(const [cx,cy] of [[x,204],[y,65]]) group.append(svg('circle',{cx,cy,r:3,fill:color}));
    }
    fragment.append(group);
  });
  map.replaceChildren(fragment);
  for (const button of get('views').children) button.setAttribute('aria-pressed',String(button.textContent===view));
}
function cards() {
  const first = currentPage * pageSize;
  const items = matches.slice(first,first+pageSize).map(i => {
    const [title,old,newer,type] = links[i];
    const button = node('button','','card');
    button.dataset.index = i;
    button.append(node('span',type+' · '+evidenceOf(links[i]),'tag'),node('span',title,'cardTitle'),node('span',old+' → '+newer,'refs'));
    return button;
  });
  get('cards').replaceChildren(...items);
  get('count').textContent = matches.length ? 'Showing '+(first+1)+'–'+(first+items.length)+' of '+matches.length+' passage pairs' : 'No passages match. Try another phrase or clear the filters.';
  document.querySelector('.pager').hidden = matches.length<=pageSize;
  get('prev').disabled = currentPage===0;
  get('next').disabled = first+pageSize>=matches.length;
  get('page').textContent = 'Page '+(currentPage+1)+' of '+Math.ceil(matches.length/pageSize);
}
function filter() {
  const query = normalize(get('search').value), type = get('filter').value;
  matches = links.map((_,i)=>i).filter(i=>(!type || links[i][3]===type) && (!get('chapter').value || links[i].slice(1,3).some(ref=>chapterOf(ref)===get('chapter').value)) && (!get('evidence').value || evidenceOf(links[i])===get('evidence').value) && index[i].includes(query));
  currentPage = 0;
  get('shown').textContent = query || type || get('chapter').value || get('evidence').value ? matches.length+' matching current filters' : 'Across both testaments';
  get('reset').disabled = !query && !type && !get('chapter').value && !get('evidence').value;
  draw();
  cards();
}
get('total').textContent = links.length.toLocaleString();
get('search').oninput = filter;
get('filter').onchange = filter;
get('evidence').onchange=filter;
get('chapter').onchange=()=>follow(get('chapter').value);
get('reset').onclick=()=>{ follow(''); get('search').focus(); };
get('views').onclick = event => {
  if(event.target.tagName==='BUTTON') { view=event.target.textContent; draw(); }
};
for(const [id,step] of [['prev',-1],['next',1]]) get(id).onclick = () => {
  currentPage+=step; cards(); get('cards').firstElementChild?.focus();
};
document.addEventListener('click', event => {
  const mark = event.target.closest('[data-index]');
  if(mark) openLink(Number(mark.dataset.index));
});
function restore() {
  const params=new URLSearchParams(location.search);
  get('chapter').value=params.get('chapter') || '';
  filter();
  const pair=links.findIndex(row=>pairKey(row)===params.get('pair'));
  if(pair>=0) openLink(pair,false);
  else if(dialog.open) dialog.close();
}
dialog.addEventListener('close',()=>{
  if(!dialog.open && new URLSearchParams(location.search).has('pair')) history.replaceState(null,'',address(get('chapter').value,''));
});
window.addEventListener('popstate',restore);
restore();
