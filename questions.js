// questions.js
// Class 10 Computer Science Question Bank (200 Questions)
// Spans Unit 1 (Networking), Unit 2 (DBMS), Unit 3 (Multimedia), Unit 4 (Python), and Unit 5 (AI & Emerging Tech)

const EVALUATION_QUESTION_BANK = [
  // ============ UNIT 1: COMPUTER NETWORK AND COMMUNICATION (Questions 1 - 40) ============
  {
    q: "What is a computer network?",
    o: [
      "A single computer executing programs",
      "A group of two or more computers and devices connected to share data, resources, and messages",
      "An offline storage terminal in a local room",
      "A database server running local SQL queries"
    ],
    c: 1,
    r: "A computer network is a group of two or more computers and devices connected via wired or wireless media to share data and resources."
  },
  {
    q: "Which cable type is standard for fast Ethernet connections, offering better speed than CAT5e?",
    o: ["Coaxial Cable", "CAT6 (Category 6)", "Telephone Copper wire", "Serial RS232"],
    c: 1,
    r: "CAT6 is a type of network cable used for fast Ethernet connections, offering higher speeds and reliability than CAT5e."
  },
  {
    q: "CAT6 cables support data speeds up to ______ over a distance of 100 meters.",
    o: ["100 Mbps", "500 Mbps", "1 Gbps", "10 Gbps"],
    c: 2,
    r: "CAT6 cables can support speeds up to 1 Gbps over a standard distance of 100 meters."
  },
  {
    q: "What is the maximum data speed CAT6 cables can reach over shorter distances?",
    o: ["1 Gbps", "2 Gbps", "5 Gbps", "10 Gbps"],
    c: 3,
    r: "CAT6 cables can reach speeds up to 10 Gbps over shorter distances under optimal conditions."
  },
  {
    q: "What does DSL stand for in broadband communication?",
    o: [
      "Digital System Line",
      "Data Subscriber Link",
      "Digital Subscriber Line",
      "Direct Service Loop"
    ],
    c: 2,
    r: "DSL stands for Digital Subscriber Line, which uses standard copper telephone lines to deliver broadband internet."
  },
  {
    q: "Which broadband connection type transmits data using light waves through thin glass or plastic fibers?",
    o: ["DSL", "Cable", "Fiber-optic", "Satellite"],
    c: 2,
    r: "Fiber-optic broadband uses special glass or plastic wires to transmit data signals at extremely high speeds using light waves."
  },
  {
    q: "What is the actual amount of data successfully sent or received over a network in a given time called?",
    o: ["Bandwidth", "Throughput", "Latency", "Frequency"],
    c: 1,
    r: "Throughput means the actual amount of data that is successfully sent or received over a network in a certain amount of time."
  },
  {
    q: "What is the maximum data carrying capacity of a network channel called?",
    o: ["Throughput", "Bandwidth", "Frequency", "Hops"],
    c: 1,
    r: "Bandwidth is the maximum amount of data that a network can carry in a given time, representing the 'size of the highway'."
  },
  {
    q: "Which frequency unit represents one million cycles per second?",
    o: ["Hz (Hertz)", "kHz (Kilohertz)", "MHz (Megahertz)", "GHz (Gigahertz)"],
    c: 2,
    r: "MHz stands for Megahertz, which represents 1 million cycles per second. kHz is 1,000, and GHz is 1 billion."
  },
  {
    q: "What is the frequency range commonly used by standard Wi-Fi routers?",
    o: ["88 - 108 MHz", "2.4 GHz and 5 GHz", "530 - 1710 kHz", "24 - 100 GHz"],
    c: 1,
    r: "Wi-Fi operates on the 2.4 GHz and 5 GHz frequency bands."
  },
  {
    q: "Which transmission mode allows data transfer in only one direction (unidirectional)?",
    o: ["Simplex mode", "Half-duplex mode", "Full-duplex mode", "Multiplex mode"],
    c: 0,
    r: "Simplex mode is a transmission type where data can flow in only one direction (e.g., TV or radio broadcasting)."
  },
  {
    q: "Which is a real-world example of simplex communication?",
    o: ["Walkie-talkie", "Mobile phone call", "Television broadcasting", "Internet video chat"],
    c: 2,
    r: "Television broadcasting is a simplex communication where data only travels from the station to the viewer's monitor."
  },
  {
    q: "What communication mode allows data to flow in both directions, but only one direction at a time?",
    o: ["Simplex mode", "Half-duplex mode", "Full-duplex mode", "Bypass mode"],
    c: 1,
    r: "Half-duplex mode allows bi-directional communication, but only one device can transmit at a time (e.g., walkie-talkies)."
  },
  {
    q: "Which is an example of half-duplex communication?",
    o: ["Radio broadcasting", "Walkie-talkie", "Landline telephone", "Fibre optic line"],
    c: 1,
    r: "A walkie-talkie is a classic example of half-duplex, where one person speaks while the other listens, switching turns."
  },
  {
    q: "In full-duplex communication, data flows in both directions ______.",
    o: ["Only when the line is idle", "One direction at a time", "Simultaneously", "By skipping intermediate nodes"],
    c: 2,
    r: "Full-duplex mode allows data and information to flow in both directions simultaneously (e.g., mobile phones)."
  },
  {
    q: "Which of the following is classified as guided communication media?",
    o: ["Bluetooth signals", "Satellite link", "Optical Fiber Cable", "Radio waves"],
    c: 2,
    r: "Optical Fiber Cable is a guided (wired) medium because it utilizes physical cables to direct light signals."
  },
  {
    q: "Which of the following is classified as unguided communication media?",
    o: ["CAT6 Cable", "Coaxial Cable", "Wi-Fi", "Optical Fiber"],
    c: 2,
    r: "Wi-Fi uses wireless radio waves traveling through the air, making it an unguided (wireless) medium."
  },
  {
    q: "What is the speed of light pulses traveling through an optical fiber cable?",
    o: ["Around 3,000 km/s", "Around 30,000 km/s", "Over 200,000 km/s", "Exactly 340 m/s"],
    c: 2,
    r: "Optical fiber sends data using light pulses traveling at near light speed—over 200,000 km/s!"
  },
  {
    q: "Which optical fiber connectors are mentioned in the standard syllabus?",
    o: [
      "RJ-11 and RJ-45",
      "Straight Tip (ST), Screw-Mounted Adaptor (SMA), and Subscriber Connector (SC)",
      "USB-A and USB-C",
      "HDMI and DisplayPort"
    ],
    c: 1,
    r: "Common connectors used with optical fiber include Straight Tip (ST), Screw-Mounted Adaptor (SMA), and Subscriber Connector (SC)."
  },
  {
    q: "What wireless technology uses Frequency Hopping Spread Spectrum (FHSS) to prevent signal interference?",
    o: ["Wi-Fi", "Bluetooth", "RFID", "Infrared"],
    c: 1,
    r: "Bluetooth uses Frequency Hopping Spread Spectrum (FHSS) to make connections reliable and avoid signal problems."
  },
  {
    q: "What does RFID stand for?",
    o: [
      "Radio Frequency Identification",
      "Remote File Information Delivery",
      "Range Frequency Indicator Device",
      "Router Firewall Internet Defender"
    ],
    c: 0,
    r: "RFID stands for Radio Frequency Identification, which uses radio waves to transfer data between tags and readers."
  },
  {
    q: "RFID tags that do not contain an internal battery and rely on reader power are called ______.",
    o: ["Active tags", "Static tags", "Passive tags", "Inductive tags"],
    c: 2,
    r: "Passive RFID tags do not have an internal battery and are powered by the electromagnetic energy of the reader."
  },
  {
    q: "Satellite communication systems have been in active global service since which year?",
    o: ["1955", "1965", "1975", "1985"],
    c: 1,
    r: "Artificial satellites have been in global service for telecommunication, radio, and television since 1965."
  },
  {
    q: "How many pins are found in a standardized Registered Jack 45 (RJ-45) connector?",
    o: ["4 pins", "6 pins", "8 pins", "10 pins"],
    c: 2,
    r: "The standard RJ-45 connector features exactly eight pins and is used to terminate Ethernet cables."
  },
  {
    q: "What device is used in computer networks to connect different cables like copper and fiber optic?",
    o: ["Repeater", "Media Converter", "Hub", "Bridge"],
    c: 1,
    r: "A media converter is a networking device that connects different types of media, such as converting copper electrical signals to fiber optic light waves."
  },
  {
    q: "Which networking device regenerates weak incoming signals to enable long-distance transmission?",
    o: ["Switch", "Router", "Repeater", "Gateway"],
    c: 2,
    r: "A repeater accepts weak signals, regenerates (amplifies) them, and sends them along to boost transmission range."
  },
  {
    q: "What networking device connects multiple computers in a star topology and is now largely replaced by switches?",
    o: ["Router", "Bridge", "Hub", "Modem"],
    c: 2,
    r: "A Hub connects computers in a star topology but broadcasts data to all ports, making it slower and now replaced by intelligent switches."
  },
  {
    q: "Which networking device joins multiple networks together and routes data based on IP addresses?",
    o: ["Bridge", "Repeater", "Hub", "Router"],
    c: 3,
    r: "The router is an intelligent connectivity device that connects multiple networks and determines the best path using IP addresses."
  },
  {
    q: "Which network topology uses a single central cable segment (bus) to connect all nodes with terminators at both ends?",
    o: ["Star Topology", "Bus Topology", "Ring Topology", "Hybrid Topology"],
    c: 1,
    r: "Bus topology connects all nodes to a single central cable. Terminators are required at both starting and ending points."
  },
  {
    q: "Which is the most common network topology, connecting all nodes to a central hub or switch?",
    o: ["Bus Topology", "Star Topology", "Ring Topology", "Tree Topology"],
    c: 1,
    r: "Star topology is the most common topology. It connects all computers to a central device (hub or switch)."
  },
  {
    q: "What type of network topology forms a closed loop and usually uses fiber optic cable where data is transferred sequentially?",
    o: ["Bus Topology", "Star Topology", "Ring Topology", "Mesh Topology"],
    c: 2,
    r: "Ring topology forms a closed loop, transferring data sequentially from one computer to the next."
  },
  {
    q: "What is a network topology called when it combines two or more different topologies (e.g., Star and Ring)?",
    o: ["Mesh Topology", "Bus-Star Topology", "Hybrid Topology", "Complex Topology"],
    c: 2,
    r: "A hybrid topology is a combination of two or more different network topologies (such as star and ring) within a single network."
  },
  {
    q: "What type of network connects personal devices (smartphones, laptops, smartwatches) within a short range of up to 10 meters?",
    o: ["PAN (Personal Area Network)", "LAN (Local Area Network)", "MAN (Metropolitan Area Network)", "WAN (Wide Area Network)"],
    c: 0,
    r: "A Personal Area Network (PAN) connects personal devices close to an individual, typically within a 10-meter range."
  },
  {
    q: "What type of network is limited to a small area like a room, building, school, or college computer lab?",
    o: ["PAN", "LAN", "MAN", "WAN"],
    c: 1,
    r: "A Local Area Network (LAN) is a network limited to small geographical areas like a school lab or building."
  },
  {
    q: "Which network type spans a medium-sized area like a city, valley, or metropolitan area?",
    o: ["PAN", "LAN", "MAN", "WAN"],
    c: 2,
    r: "A Metropolitan Area Network (MAN) covers a city or valley, often owned by cable TV networks or telephone companies."
  },
  {
    q: "What is the largest computer network that covers the entire world?",
    o: ["LAN", "MAN", "WAN (Wide Area Network)", "PAN"],
    c: 2,
    r: "A Wide Area Network (WAN) covers a large geographical area, spanning countries or the entire globe (e.g., the Internet)."
  },
  {
    q: "Which network model utilizes one or more powerful computers to provide services to client workstations?",
    o: ["Peer-to-Peer Network", "Client-Server Network", "Ad-Hoc Network", "Distributed Ring"],
    c: 1,
    r: "In a Client-Server network, powerful server computers control resources and provide services to client computers."
  },
  {
    q: "Which network model treats all connected computers as equals (peers) with no centralized administrator?",
    o: ["Client-Server Network", "Peer-to-Peer Network", "Domain Controller System", "Mainframe Terminal Network"],
    c: 1,
    r: "A Peer-to-Peer network (work group) has equal relationships between nodes, with no central server or administrator required."
  },
  {
    q: "What was the very first network protocol used on the precursor to the Internet?",
    o: ["TCP/IP", "HTTP", "NCP (Network Control Protocol)", "DHCP"],
    c: 2,
    r: "NCP (Network Control Protocol) was the first protocol, used on the historical ARPANET."
  },
  {
    q: "What is the protocol used to automatically assign IP addresses to devices on a network?",
    o: ["SMTP", "FTP", "DHCP (Dynamic Host Configuration Protocol)", "DNS"],
    c: 2,
    r: "DHCP automatically allocates IP addresses to devices when they connect to a network so they can communicate."
  },

  // ============ UNIT 2: DATABASE MANAGEMENT SYSTEM (Questions 41 - 80) ============
  {
    q: "What is the relationship between data and information?",
    o: [
      "Data is processed, while information is raw facts",
      "Data represents raw, unprocessed facts, while information is organized data with meaning",
      "They are exactly identical in databases",
      "Data is text and information is numbers"
    ],
    c: 1,
    r: "Data consists of raw, unprocessed facts and figures (no clear meaning), which becomes meaningful 'information' once processed."
  },
  {
    q: "What is a Database Management System (DBMS)?",
    o: [
      "A database hardware storage cabinet",
      "An application software designed to store, manage, and organize data efficiently",
      "An operating system for computers",
      "A spreadsheet program like Excel"
    ],
    c: 1,
    r: "A DBMS is application software that provides systematic ways to create, retrieve, update, and delete data in structured databases."
  },
  {
    q: "Which of the following is an open-source, widely-used relational database management system (RDBMS)?",
    o: ["Oracle", "Microsoft SQL Server", "MySQL", "MongoDB"],
    c: 2,
    r: "MySQL is a popular, open-source relational database management system widely used in web development."
  },
  {
    q: "What database model stores data in tables consisting of rows and columns linked by common key fields?",
    o: ["NoSQL Database", "Hierarchical Database", "RDBMS (Relational Database)", "Network Database"],
    c: 2,
    r: "An RDBMS stores data in tables (relations) made of rows and columns, linked together via keys."
  },
  {
    q: "What SQL data type is used to store whole numbers (integers)?",
    o: ["VARCHAR", "DECIMAL", "INT", "DATE"],
    c: 2,
    r: "The INT data type is used in SQL to store standard whole numbers (integers)."
  },
  {
    q: "Which SQL data type is used for variable-length text, making it flexible for names and addresses?",
    o: ["CHAR(n)", "VARCHAR(n)", "TEXT", "INT"],
    c: 1,
    r: "VARCHAR is variable-length text, reserving only the actual characters stored up to limit 'n'."
  },
  {
    q: "What is the primary difference between CHAR(n) and VARCHAR(n) data types?",
    o: [
      "CHAR stores numbers, VARCHAR stores letters",
      "CHAR has a fixed length (always padding to n), while VARCHAR has a variable length up to n",
      "VARCHAR is much older than CHAR",
      "CHAR is used for dates and times"
    ],
    c: 1,
    r: "CHAR(n) is fixed-length and always pads empty space to 'n' characters, while VARCHAR(n) is variable-length and occupies only the actual characters inserted."
  },
  {
    q: "In database design, a vertical column containing a single type of data category is called a ______.",
    o: ["Record", "Field (or Column)", "Table", "Relationship"],
    c: 1,
    r: "A column or vertical segment in a table is called a Field, representing a specific attribute of the entity."
  },
  {
    q: "In database design, a horizontal row representing a single, complete set of data about one entity is called a ______.",
    o: ["Field", "Record (or Row/Tuple)", "Schema", "Constraint"],
    c: 1,
    r: "A horizontal row containing complete information for all fields of a single entry is called a Record."
  },
  {
    q: "What is a Primary Key in a relational database?",
    o: [
      "A key that can accept duplicate and NULL values",
      "A field that uniquely identifies each record in a table and cannot be empty (NULL)",
      "A key that references the primary key of another table",
      "A key made of exactly three integer columns"
    ],
    c: 1,
    r: "A Primary Key uniquely identifies every record in a table. It cannot contain duplicate values and cannot be NULL."
  },
  {
    q: "What is a Foreign Key?",
    o: [
      "A key generated from an external database system",
      "A field in one table that refers to the primary key in another table, creating a relationship",
      "A key that can never accept numeric data types",
      "A combination of multiple columns that allows duplicate values"
    ],
    c: 1,
    r: "A Foreign Key is a field in a table that references the primary key of another table, serving as a link between them."
  },
  {
    q: "What type of key is formed by combining two or more fields to uniquely identify a record?",
    o: ["Primary Key", "Foreign Key", "Composite Key", "Super Key"],
    c: 2,
    r: "A Composite Key combines two or more columns to create a unique identifier when no single column is unique."
  },
  {
    q: "Which database relationship exists when a single record in Table A maps to only one record in Table B?",
    o: ["One-to-one (1:1)", "One-to-many (1:M)", "Many-to-many (M:M)", "Self-referencing"],
    c: 0,
    r: "A One-to-One relationship maps exactly one row of Table A to exactly one row of Table B (e.g., Person and Passport)."
  },
  {
    q: "Which database relationship exists when one record in Table A maps to multiple records in Table B, but each record in Table B maps to only one in Table A?",
    o: ["One-to-one", "One-to-many (1:M)", "Many-to-many", "Recursive relationship"],
    c: 1,
    r: "A One-to-Many relationship (e.g., Teacher and Classes) allows a parent row to have multiple child rows, but each child has one parent."
  },
  {
    q: "Which database relationship requires a third table (called a junction table) to link records together?",
    o: ["One-to-one", "One-to-many", "Many-to-many (M:M)", "Flat schema"],
    c: 2,
    r: "Many-to-Many relationships (e.g., Students and Courses) require an intermediate junction table to map multiple-to-multiple relations."
  },
  {
    q: "MySQL constraints like NOT NULL are used to ______.",
    o: [
      "Format columns with default colors",
      "Enforce rules on table columns to maintain data accuracy and integrity",
      "Encrypt text values automatically",
      "Convert text inputs into decimal fractions"
    ],
    c: 1,
    r: "Constraints are rules applied to columns to prevent invalid, incorrect, or empty data entries, ensuring integrity."
  },
  {
    q: "What category of SQL commands is used to define, modify, and delete the physical structure of database objects like tables?",
    o: ["DML (Data Manipulation Language)", "DDL (Data Definition Language)", "DCL (Data Control Language)", "TCL (Transaction Control Language)"],
    c: 1,
    r: "DDL (Data Definition Language) handles database structures (schemas, tables, indexes) using commands like CREATE, ALTER, and DROP."
  },
  {
    q: "Which SQL command belongs to Data Definition Language (DDL)?",
    o: ["INSERT", "SELECT", "ALTER", "UPDATE"],
    c: 2,
    r: "ALTER is a DDL command because it modifies the structure of an existing table."
  },
  {
    q: "Which SQL command is used to permanently remove a database table and all its structural definition?",
    o: ["DELETE", "TRUNCATE", "DROP", "REMOVE"],
    c: 2,
    r: "The DROP TABLE command permanently deletes a table structure and all its records from the database."
  },
  {
    q: "What is the SQL command used to change the name of an existing table or column?",
    o: ["ALTER", "RENAME", "MODIFY", "RESTRUCTURE"],
    c: 1,
    r: "RENAME is used to change the name of database objects like tables or columns."
  },
  {
    q: "What category of SQL commands is used to insert, retrieve, update, and delete actual records in tables?",
    o: ["DDL", "DML (Data Manipulation Language)", "DCL", "TCL"],
    c: 1,
    r: "DML (Data Manipulation Language) deals directly with table contents/records using SELECT, INSERT, UPDATE, and DELETE."
  },
  {
    q: "Which SQL command is used to add new rows of records to a database table?",
    o: ["CREATE", "INSERT", "ADD", "UPDATE"],
    c: 1,
    r: "The INSERT INTO command adds new rows/records into an existing table."
  },
  {
    q: "Which SQL command is used to retrieve or query data from tables?",
    o: ["GET", "EXTRACT", "SELECT", "QUERY"],
    c: 2,
    r: "SELECT is the fundamental DML query command used to retrieve records from one or more tables."
  },
  {
    q: "Which clause is used in a SELECT statement to filter records based on specific conditions?",
    o: ["FROM", "WHERE", "HAVING", "GROUP BY"],
    c: 1,
    r: "The WHERE clause filters rows, returning only those that satisfy the specified logical conditions."
  },
  {
    q: "What operator is used with the WHERE clause to search for a specified pattern in a column?",
    o: ["EQUAL", "MATCH", "LIKE", "COMPARE"],
    c: 2,
    r: "The LIKE clause is used in SQL to search for specific character patterns using wildcard symbols."
  },
  {
    q: "In MySQL LIKE wildcards, what does the percent sign (%) represent?",
    o: [
      "Exactly one single character",
      "Zero, one, or multiple characters",
      "A numeric value range",
      "An empty or null string only"
    ],
    c: 1,
    r: "The % wildcard represents any number of characters (zero, one, or many) in pattern matching."
  },
  {
    q: "In MySQL LIKE wildcards, what does the underscore (_) represent?",
    o: [
      "Zero characters",
      "Exactly one single character",
      "A space character only",
      "Any numerical digit"
    ],
    c: 1,
    r: "The underscore (_) wildcard matches exactly one single character in pattern matching."
  },
  {
    q: "The query: SELECT * FROM students WHERE Name LIKE 'A%'; will match ______.",
    o: [
      "Names containing the letter 'A' anywhere",
      "Names that start with the letter 'A'",
      "Names that end with the letter 'A'",
      "Names that are exactly one character long"
    ],
    c: 1,
    r: "The pattern 'A%' matches any string starting with 'A' followed by any number of trailing characters."
  },
  {
    q: "The query: SELECT * FROM students WHERE Name LIKE '_man'; will match ______.",
    o: [
      "Any name starting with 'man'",
      "Names that are exactly four letters long and end with 'man'",
      "Names containing 'man' anywhere",
      "Only the name 'Aman'"
    ],
    c: 1,
    r: "The underscore represents exactly one character, so '_man' matches any 4-letter name ending in 'man' (e.g., Aman, Iman)."
  },
  {
    q: "Which SQL command is used to modify existing records in a table?",
    o: ["CHANGE", "MODIFY", "UPDATE", "ALTER"],
    c: 2,
    r: "The UPDATE command is used in DML to edit or modify existing records inside a table."
  },
  {
    q: "Which SQL command deletes records from a table, but keeps the table structure intact?",
    o: ["DROP", "REMOVE", "DELETE", "CLEAR"],
    c: 2,
    r: "The DELETE command removes rows based on a WHERE filter (or all rows if no WHERE is provided) but retains the table structure."
  },
  {
    q: "What SQL command empties all records from a table but keeps the structure, executing faster than DELETE?",
    o: ["DROP", "TRUNCATE", "REMOVE", "PURGE"],
    c: 1,
    r: "TRUNCATE is a DDL command that removes all records from a table instantly and frees up storage space while retaining structure."
  },
  {
    q: "What is an organized, readable presentation of data extracted from a database called?",
    o: ["Query", "Schema", "Report", "View"],
    c: 2,
    r: "A Report is an organized presentation of retrieved database records, formatted in readable layouts for analysis and export."
  },
  {
    q: "Which type of database report displays total or summarized values like total sales or count of students?",
    o: ["Detail report", "Summary report", "Grouped report", "Filtered report"],
    c: 1,
    r: "A Summary report aggregates data and displays consolidated values like sums, averages, or counts."
  },
  {
    q: "Which SQL aggregate function calculates the average value of a numeric column?",
    o: ["SUM()", "COUNT()", "AVG()", "MAX()"],
    c: 2,
    r: "AVG() is the built-in SQL function used to calculate the average of numeric column values."
  },
  {
    q: "What is the primary key constraint advantage?",
    o: [
      "It allows duplicate values for backup safety",
      "It allows rapid sorting by string length",
      "It ensures each record has a unique ID and cannot be left empty (NULL)",
      "It converts negative values to positive automatically"
    ],
    c: 2,
    r: "Primary keys ensure entity integrity by mandating that each row has a unique, non-empty identifier."
  },
  {
    q: "Which constraint automatically assigns a predefined value if no value is provided during data insertion?",
    o: ["NOT NULL", "UNIQUE", "DEFAULT", "CHECK"],
    c: 2,
    r: "The DEFAULT constraint assigns a specified default value to a column when an INSERT statement does not supply one."
  },
  {
    q: "Which constraint limits the range of values that can be inserted into a column using conditions (e.g., Age >= 16)?",
    o: ["PRIMARY KEY", "FOREIGN KEY", "CHECK", "DEFAULT"],
    c: 2,
    r: "The CHECK constraint enforces range or domain validation rules on column values using specific conditions."
  },
  {
    q: "RDBMS stands for ______.",
    o: [
      "Regional Database Management System",
      "Relational Database Management System",
      "Reliable Data Backup Management System",
      "Registered Data Board Module Service"
    ],
    c: 1,
    r: "RDBMS stands for Relational Database Management System."
  },
  {
    q: "Which is a major challenge of DBMS systems?",
    o: [
      "Low security compared to flat paper files",
      "Requires technical knowledge to manage and initial setup cost can be high",
      "Cannot handle more than 100 records",
      "Reduces data consistency"
    ],
    c: 1,
    r: "A DBMS is complex, requiring technical expertise, regular maintenance, and initial setup costs can be high."
  },

  // ============ UNIT 3: MULTIMEDIA (Questions 81 - 120) ============
  {
    q: "What is multimedia?",
    o: [
      "A storage device with large capacity",
      "The integration of multiple media types like text, graphics, audio, video, and animation into one platform",
      "A fast computer processor built in 1966",
      "A software program that only edits text"
    ],
    c: 1,
    r: "Multimedia is the combination of different content forms (text, audio, images, animations, video) in a single interactive platform."
  },
  {
    q: "The term multimedia is made of 'multi' and 'media'. What does 'multi' refer to?",
    o: ["Single", "Double", "Many", "Electronic"],
    c: 2,
    r: "'Multi' refers to many, and 'media' refers to forms of communication."
  },
  {
    q: "In what year was the term 'multimedia' first used to describe a performance combining art, music, and technology?",
    o: ["1956", "1966", "1976", "1986"],
    c: 1,
    r: "The term 'multimedia' was first coined in 1966 to describe a multidisciplinary artistic and technological performance."
  },
  {
    q: "Which of the following is a standard text file format that only stores raw text contents without formatting?",
    o: ["RTF", "DOCX", "TXT", "PDF"],
    c: 2,
    r: "TXT is a standard text file format that only stores plain text characters without any layout styles or fonts."
  },
  {
    q: "What text file format stands for 'Rich Text Format', supporting text styles like colors, line spacing, and sizes?",
    o: ["TXT", "RTF", "HTML", "EXE"],
    c: 1,
    r: "RTF (Rich Text Format) is a file format that stores formatted text along with styles like fonts, alignments, and colors."
  },
  {
    q: "Which native document format of Microsoft Word was introduced in 2007?",
    o: ["TXT", "RTF", "DOCX", "WPD"],
    c: 2,
    r: "DOCX is MS Word's XML-based document format, introduced in 2007 and now widely used in word processing."
  },
  {
    q: "Computer graphics are categorized into which two major types?",
    o: [
      "Analog and Digital graphics",
      "Raster (Bitmap) and Vector graphics",
      "2D and 3D wireframe layers",
      "Static and Animated templates"
    ],
    c: 1,
    r: "Computer graphics are broadly classified into Raster (Bitmap) graphics and Vector graphics."
  },
  {
    q: "Raster graphics are also known as ______.",
    o: ["Vector graphics", "Bitmap graphics", "Formula graphics", "Pixel-free layers"],
    c: 1,
    r: "Raster format of graphics is also known as Bitmap Graphics because they are composed of a grid of pixels."
  },
  {
    q: "What is a pixel?",
    o: [
      "A physical hardware wire inside screens",
      "The smallest unit or element of a picture displayed on a screen (Picture Element)",
      "A mathematical formula for drawing circles",
      "A compression algorithm used in MP3 files"
    ],
    c: 1,
    r: "Pixel stands for Picture Element. It is the smallest individual square dot or element that makes up a digital raster image."
  },
  {
    q: "Which raster image file format supports transparency, making it popular for logos?",
    o: ["JPG", "PNG", "GIF", "BMP"],
    c: 1,
    r: "PNG (Portable Network Graphics) supports background transparency, unlike standard JPEG/JPG."
  },
  {
    q: "Which image format is unique for being the only raster format that supports simple looping animations?",
    o: ["PNG", "JPG", "WEBP", "GIF"],
    c: 3,
    r: "GIF (Graphics Interchange Format) is famous as the only standard image format that natively supports looping animations."
  },
  {
    q: "What are vector graphics composed of?",
    o: ["Pixels (bitmap square dots)", "Bezier curves stored as mathematical formulas", "Compressed raw wave samples", "Frame rates per second"],
    c: 1,
    r: "Vector graphics are made of lines, shapes, and Bezier curves defined by mathematical equations. They maintain quality at any scale."
  },
  {
    q: "What is a common vector graphic file format supported by most web browsers?",
    o: ["PNG", "GIF", "SVG (Scalable Vector Graphics)", "JPG"],
    c: 2,
    r: "SVG is the standard vector graphic file format supported natively across web browsers and applications."
  },
  {
    q: "What file format stands for 'Portable Document Format' and can contain both raster and vector graphics?",
    o: ["SVG", "PDF", "DOCX", "RTF"],
    c: 1,
    r: "PDF stands for Portable Document Format. It is highly versatile and can store both raster and vector elements reliably across devices."
  },
  {
    q: "Which free online graphic editor is recommended in the textbook for editing photos and layers?",
    o: ["Adobe Photoshop", "Pixlr X", "MS Paint", "Audiomass"],
    c: 1,
    r: "The Class 10 syllabus explicitly covers Pixlr X as a free online tool for cropping, resizing, and layering graphics."
  },
  {
    q: "What is an audio waveform?",
    o: [
      "A file extension for sound clips",
      "A graph representing sound pressure changes, showing Amplitude and Wavelength over time",
      "A mathematical formula in vector images",
      "A set of pixels in bitmap audio frames"
    ],
    c: 1,
    r: "An audio waveform is a graphical representation of a sound wave over time, showcasing its physical properties."
  },
  {
    q: "What does Amplitude represent in an audio waveform graph?",
    o: ["The frequency pitch", "The loudness or volume of the sound (height of wave)", "The duration of the clip", "The compression ratio"],
    c: 1,
    r: "Amplitude represents the volume or loudness of the sound, visually represented by the height of the waveform."
  },
  {
    q: "What does Wavelength represent in an audio waveform graph?",
    o: ["The volume/loudness", "The frequency pitch or nature of vibration over time (width of wave)", "The file size in kilobytes", "The bit rate in kbps"],
    c: 1,
    r: "Wavelength determines the frequency or pitch, visually represented by the horizontal width of wave cycles."
  },
  {
    q: "Which audio file format is highly compressed, making it the most common for sharing music online?",
    o: ["WAV", "MP3", "AAC", "FLAC"],
    c: 1,
    r: "MP3 (MPEG Audio Layer 3) is a highly popular lossy audio format praised for its efficient compression capabilities."
  },
  {
    q: "Which audio file format is completely uncompressed, storing sound exactly as recorded but resulting in large file sizes?",
    o: ["MP3", "AAC", "WAV (Waveform Audio File Format)", "M4A"],
    c: 2,
    r: "WAV is an uncompressed audio format, retaining original recording quality at the expense of large file sizes."
  },
  {
    q: "What free online audio editing tool is explicitly covered in the textbook?",
    o: ["Audacity", "CapCut", "Audiomass", "Pixlr X"],
    c: 2,
    r: "The textbook explicitly details Audiomass as a free online, interactive browser-based wave editor."
  },
  {
    q: "What keyboard shortcut is used in Audiomass to trigger a new recording?",
    o: ["Spacebar", "Enter", "R key", "Ctrl + S"],
    c: 2,
    r: "Pressing the 'R' key on the keyboard in Audiomass immediately opens the recording console."
  },
  {
    q: "What does video refer to in multimedia?",
    o: [
      "A static vector illustration",
      "A collection of pictures known as frames run over time to create the illusion of motion",
      "A series of high-pitch audio frequencies",
      "A NoSQL database of media items"
    ],
    c: 1,
    r: "Video is a sequence of static images (frames) played back rapidly to simulate fluid movement, typically with synchronized audio."
  },
  {
    q: "What does FPS stand for in video technology?",
    o: [
      "File Processing System",
      "Frames Per Second (Frame Rate)",
      "Frequency Pitch Speed",
      "Fixed Pixel Standard"
    ],
    c: 1,
    r: "FPS stands for Frames Per Second, which measures the rate at which video frames are rendered to determine smoothness."
  },
  {
    q: "Which video resolution standard represents Full High Definition (FHD)?",
    o: ["720 x 480 pixels", "1280 x 720 pixels", "1920 x 1080 pixels", "3840 x 2160 pixels"],
    c: 2,
    r: "FHD (Full High Definition) has a standard resolution of 1920 x 1080 pixels."
  },
  {
    q: "What is the pixel dimension of standard HD (High Definition) video?",
    o: ["720 x 480", "1280 x 720", "1920 x 1080", "640 x 480"],
    c: 1,
    r: "Standard HD (720p) video resolution is exactly 1280 x 720 pixels."
  },
  {
    q: "Which video file format stands for 'MPEG-4 Part 14' and is praised for its high compression?",
    o: ["AVI", "MOV", "MP4", "MKV"],
    c: 2,
    r: "MP4 (MPEG-4 Part 14) is the most widely compatible and compressed video format used across streaming platforms."
  },
  {
    q: "What video file format is the native extension of Apple's QuickTime Movie player?",
    o: ["MP4", "MOV", "AVI", "WMV"],
    c: 1,
    r: "MOV is Apple's QuickTime multimedia file format."
  },
  {
    q: "What does AVI stand for in video formatting?",
    o: [
      "Audio Video Interleave",
      "Advanced Video Integration",
      "Automated Vector Interface",
      "Analog Video Interpreter"
    ],
    c: 0,
    r: "AVI stands for Audio Video Interleave, a classic video container format developed by Microsoft."
  },
  {
    q: "Which free video editing application (online and mobile) is highlighted in the textbook?",
    o: ["Premiere Pro", "CapCut", "iMovie", "VLC Player"],
    c: 1,
    r: "The syllabus details CapCut as a primary, easy-to-use video editor with a timeline and effects panels."
  },
  {
    q: "What is the video editing interface region where you arrange clips, audio, and transitions sequentially?",
    o: ["Preview Area", "Tools Panel", "Timeline Area", "Media Library"],
    c: 2,
    r: "The Timeline is the chronological editing space where video tracks, audio clips, and overlays are layered."
  },
  {
    q: "What is animation?",
    o: [
      "A high-definition video camera recording",
      "Computer-generated movements of pictures or graphics",
      "An uncompressed audio file WAV block",
      "A static vector illustration layer"
    ],
    c: 1,
    r: "Animation refers to simulated movement created by displaying a sequence of static drawings or computer-generated assets."
  },
  {
    q: "What is the primary characteristic of 2D animations?",
    o: [
      "They are modeled with depth grids and rigged with bone skeletons",
      "They are flat in nature, possessing width and height only",
      "They require expensive hardware and 3D printing",
      "They are strictly drawn in monochrome paint"
    ],
    c: 1,
    r: "2D animations are flat in nature, modeled on two dimensions (width and height), often drawn frame-by-frame."
  },
  {
    q: "What is the primary characteristic of 3D animations?",
    o: [
      "They have width and height only, being completely flat",
      "They possess perspective, modeled with width, height, and depth",
      "They do not support colors or lighting effects",
      "They only work on printed paper booklets"
    ],
    c: 1,
    r: "3D animations possess perspective, having depth in addition to width and height, usually modeled, rigged, and rendered."
  },
  {
    q: "Which movie is famous for being the first full-length 3D animated feature film (released in 1995)?",
    o: ["Shrek", "Toy Story", "The Lion King", "Finding Nemo"],
    c: 1,
    r: "Pixar's Toy Story, released in 1995, was the world's first fully 3D computer-animated feature film."
  },
  {
    q: "What tool in CapCut allows you to split or cut a video track at the current cursor position?",
    o: ["Trim handle", "Split tool (Ctrl + B)", "Transition tool", "Crop box"],
    c: 1,
    r: "The Split button (or Ctrl + B shortcut) splits a video clip into two separate segments on the timeline."
  },
  {
    q: "What are visual transitions in video editing?",
    o: [
      "The resolution settings of the output MP4",
      "Effects added in between video clips to connect them smoothly",
      "Frequencies used in backing audio tracks",
      "Skins applied to character models"
    ],
    c: 1,
    r: "Transitions (such as dissolve or radial blur) are blended effects applied between adjacent clips to bridge them smoothly."
  },
  {
    q: "What are layers in photo editing tools like Pixlr?",
    o: [
      "Individual physical printer ink cartridges",
      "Stackable transparent sheets that allow separate elements to be edited independently",
      "Resolutions used in vector lines",
      "Color values used in pixel grids"
    ],
    c: 1,
    r: "Layers allow editors to isolate text, backgrounds, and shapes on separate planes to manipulate them without affecting others."
  },
  {
    q: "Which cutout tool allows freehand shape selection to crop raster graphics?",
    o: ["Draw cutout", "Lasso cutout", "Shape cutout", "Magic wand"],
    c: 1,
    r: "The Lasso cutout tool enables freehand selection borders to cut out or isolate complex graphic regions."
  },

  // ============ UNIT 4: PROGRAMMING IN PYTHON (Questions 121 - 160) ============
  {
    q: "Which statement is standard in Python to print output to the screen?",
    o: ["input()", "print()", "display()", "write()"],
    c: 1,
    r: "Python utilizes the built-in print() function to write outputs to the console."
  },
  {
    q: "How do you capture text input from the user in Python?",
    o: ["get_input()", "read()", "input()", "sys.read()"],
    c: 2,
    r: "The input() function prompts the user in the console and captures their keystrokes as a string value."
  },
  {
    q: "What is the return type of the input() function by default?",
    o: ["Integer (int)", "Float (float)", "String (str)", "Boolean (bool)"],
    c: 2,
    r: "The input() function always returns the captured user entry as a string (str) data type."
  },
  {
    q: "How can you convert a string input (e.g., '25') into a mathematical integer?",
    o: ["float(input)", "int(input)", "str(input)", "cast(input)"],
    c: 1,
    r: "Type casting via the int() constructor parses string numbers into operable integers."
  },
  {
    q: "Which operator represents exponents (power) in Python?",
    o: ["^", "*", "**", "//"],
    c: 2,
    r: "Python uses double asterisks (**) to perform exponent/power calculations (e.g., 2**3 is 8)."
  },
  {
    q: "What operator is used for floor division in Python, yielding only whole numbers?",
    o: ["/", "//", "%", "div"],
    c: 1,
    r: "The double slash (//) operator performs floor division, truncating fractional decimal results."
  },
  {
    q: "What is the output of print(9 // 2) in Python?",
    o: ["4.5", "4", "5", "1"],
    c: 1,
    r: "9 divided by 2 is 4.5. Floor division (//) discards the decimal portion, yielding 4."
  },
  {
    q: "What is the output of print(9 % 2) in Python?",
    o: ["4.5", "4", "5", "1"],
    c: 3,
    r: "The modulo (%) operator returns the remainder of integer division, which is 1 for 9 divided by 2."
  },
  {
    q: "Which relational operator is used to test if two values are exactly equal?",
    o: ["=", "==", "===", "is"],
    c: 1,
    r: "In Python, the double equal sign (==) is the equality comparison operator, while a single (=) is for variable assignment."
  },
  {
    q: "Which logical operator returns True if both conditions are True?",
    o: ["or", "not", "and", "&&"],
    c: 2,
    r: "The 'and' logical operator requires all evaluated conditions to be True to return True."
  },
  {
    q: "What Python keyword is used to evaluate alternate conditions in sequence?",
    o: ["else if", "elseif", "elif", "case"],
    c: 2,
    r: "Python uses 'elif' (short for else-if) to chain multiple conditions sequentially."
  },
  {
    q: "A loop structure designed to execute a block of code a known number of times is a ______.",
    o: ["while loop", "for loop", "infinite loop", "nested branch"],
    c: 1,
    r: "The 'for' loop is preferred when the number of iterations is predetermined or bounded by a sequence."
  },
  {
    q: "What values are generated by range(1, 6)?",
    o: ["1, 2, 3, 4, 5, 6", "1, 2, 3, 4, 5", "0, 1, 2, 3, 4, 5", "2, 3, 4, 5"],
    c: 1,
    r: "The range(start, stop) function generates integers starting from 'start' and stopping right before 'stop'."
  },
  {
    q: "Which loop runs continuously as long as a specified condition remains True?",
    o: ["for loop", "while loop", "nested loop", "do-while loop"],
    c: 1,
    r: "The 'while' loop is an indefinite loop that executes repeatedly until its logical condition turns False."
  },
  {
    q: "What is a Python List?",
    o: [
      "A static database key constraint",
      "A built-in data type used to store multiple items in a single variable",
      "A file handling system mode",
      "A mathematical function in Matplotlib"
    ],
    c: 1,
    r: "A Python list is a mutable, ordered sequence of items enclosed in square brackets, e.g., ['Apple', 20, True]."
  },
  {
    q: "Which keyword is used to define a custom user-defined function in Python?",
    o: ["function", "def", "define", "func"],
    c: 1,
    r: "The 'def' keyword is the mandatory prefix to define functions in Python."
  },
  {
    q: "What are the values passed into a function inside the parentheses when defining it?",
    o: ["Arguments", "Parameters", "Variables", "Returns"],
    c: 1,
    r: "Parameters are placeholders defined in the function header, while Arguments are the actual values passed during calling."
  },
  {
    q: "What are the actual values passed into a function when calling it?",
    o: ["Parameters", "Arguments", "Constants", "Scopes"],
    c: 1,
    r: "Arguments are the actual data passed to a function during its execution call."
  },
  {
    q: "What function can be used to stop execution of a loop immediately?",
    o: ["stop", "exit()", "break", "continue"],
    c: 2,
    r: "The 'break' statement terminates the enclosing loop immediately."
  },
  {
    q: "Variables declared inside a function have ______ scope.",
    o: ["Global", "Local", "Static", "System"],
    c: 1,
    r: "Local scope limits variable visibility solely to the function block in which they are declared."
  },
  {
    q: "Variables declared at the top level of a script have ______ scope.",
    o: ["Local", "Class", "Global", "Universal"],
    c: 2,
    r: "Global scope variables are defined outside functions and are accessible anywhere in the script."
  },
  {
    q: "What statement allows a function to send a computed value back to the caller?",
    o: ["print", "return", "send", "yield"],
    c: 1,
    r: "The 'return' keyword terminates a function and sends the result value back to the code that called it."
  },
  {
    q: "Which Python package is a highly powerful tool used for manipulating structured data tables and loading CSV files?",
    o: ["NumPy", "Pandas", "Matplotlib", "Turtle"],
    c: 1,
    r: "Pandas is the primary data analysis and manipulation library, using DataFrame structures."
  },
  {
    q: "What command is executed in terminal shells to install the Pandas library?",
    o: ["npm install pandas", "pip install pandas", "conda load pandas", "apt-get pandas"],
    c: 1,
    r: "The Python package manager utility utilizes 'pip install' to download and install packages from PyPI."
  },
  {
    q: "Which Pandas function is standard to load a CSV file into a DataFrame?",
    o: ["pandas.open_csv()", "pandas.read_csv()", "pandas.DataFrame()", "pandas.load()"],
    c: 1,
    r: "The read_csv() function parses a CSV file and loads it into a standard Pandas DataFrame."
  },
  {
    q: "What Pandas property returns the size of a DataFrame as a tuple (rows, columns)?",
    o: ["info()", "shape", "columns", "size"],
    c: 1,
    r: "The .shape attribute returns a tuple of (rows, columns) representing the DataFrame dimensions."
  },
  {
    q: "Which method is used to write a Pandas DataFrame back into a CSV file?",
    o: ["write_csv()", "to_csv()", "save_csv()", "export()"],
    c: 1,
    r: "The to_csv() method exports data frame rows and columns into a structured CSV file."
  },
  {
    q: "What parameter in to_csv() is set to False to prevent writing numeric row indexes as columns?",
    o: ["index=False", "header=False", "sep=','", "columns=None"],
    c: 0,
    r: "Setting index=False removes the default numerical index column from the exported CSV file."
  },
  {
    q: "Which library is a pre-built graphical drawing module in Python, using a moving turtle cursor?",
    o: ["Matplotlib", "Seaborn", "Turtle", "Plotly"],
    c: 2,
    r: "The 'turtle' module is Python's standard drawing utility, designed for introductory interactive computer graphics."
  },
  {
    q: "What Turtle command lifts the drawing pen off the canvas, stopping it from drawing lines?",
    o: ["pendown()", "penup()", "color()", "hideturtle()"],
    c: 1,
    r: "The penup() command lifts the pen, allowing the turtle cursor to move without drawing trace lines."
  },
  {
    q: "Which Turtle commands are used to fill a closed polygon with a specified fillcolor?",
    o: [
      "color() and penup()",
      "begin_fill() and end_fill()",
      "circle() and forward()",
      "shape() and speed()"
    ],
    c: 1,
    r: "Enclose your shape drawing commands between begin_fill() and end_fill() to apply the active fill color to a polygon."
  },
  {
    q: "Which standard Python library serves as a primary, low-level data visualization utility for charts and graphs?",
    o: ["Seaborn", "Plotly", "Matplotlib", "Pandas"],
    c: 2,
    r: "Matplotlib is the core low-level plotting library in Python, utilizing its pyplot interface."
  },
  {
    q: "What command is used to import Matplotlib's plotting interface using a standard alias?",
    o: [
      "import matplotlib.pyplot as plt",
      "import pandas as pd",
      "import plotly.express as px",
      "import seaborn as sn"
    ],
    c: 0,
    r: "The standard community convention is to import 'matplotlib.pyplot' under the alias 'plt'."
  },
  {
    q: "What type of error is raised at compile-time when a programmer violates Python's syntax rules (e.g., missing colons)?",
    o: ["Runtime Error", "Logical Error", "Syntax Error", "TypeError"],
    c: 2,
    r: "Syntax errors violate language grammar rules, blocking program compilation and execution."
  },
  {
    q: "What type of error occurs during active program execution (e.g., division by zero)?",
    o: ["Syntax Error", "Runtime Error (or Exception)", "Logical Error", "IndentationError"],
    c: 1,
    r: "Runtime errors occur after the program compiles and starts running, caused by invalid operations like dividing by zero."
  },
  {
    q: "What type of error occurs when a program runs without crashing but yields incorrect, unintended results?",
    o: ["Syntax Error", "Runtime Error", "Logical Error", "IndentationError"],
    c: 2,
    r: "Logical errors occur when the code logic is flawed (e.g., averaging by adding and multiplying wrongly), delivering wrong outputs without crashing."
  },
  {
    q: "Which block structure in Python is designed to handle exceptions gracefully to prevent crashes?",
    o: ["if / else", "while / try", "try / except / else / finally", "def / return"],
    c: 2,
    r: "Python's exception handling system utilizes the try-except-else-finally blocks."
  },
  {
    q: "In exception handling, which block always executes regardless of whether an exception occurred?",
    o: ["try", "except", "else", "finally"],
    c: 3,
    r: "The 'finally' block is guaranteed to execute regardless of any raised exceptions, perfect for closing files and resources."
  },
  {
    q: "Which mode is used in the open() function to open a file for writing, overwriting its existing content?",
    o: ["'r'", "'w'", "'a'", "'x'"],
    c: 1,
    r: "The 'w' (write) mode opens a file for writing, creating it if missing, or completely overwriting existing data."
  },
  {
    q: "Which mode is used in open() to add data to the end of an existing file without deleting its contents?",
    o: ["'r'", "'w'", "'a' (append)", "'x'"],
    c: 2,
    r: "The 'a' (append) mode directs writing operations exclusively to the end of the file, keeping existing content."
  },

  // ============ UNIT 5: AI AND CONTEMPORARY TECHNOLOGIES (Questions 161 - 200) ============
  {
    q: "What is Artificial Intelligence (AI)?",
    o: [
      "A database constraint that blocks duplicate entries",
      "A branch of computer science focused on creating machines that can think and act like humans",
      "A hardware server that is hosted in the clouds",
      "An uncompressed video format standard"
    ],
    c: 1,
    r: "AI is a branch of computer science dedicated to simulating human-like intelligence, reasoning, and learning capabilities in machines."
  },
  {
    q: "What is Machine Learning (ML)?",
    o: [
      "A physical machine used in manual typewriting",
      "A subset of AI that focuses on enabling computers to learn from data and improve over time without direct programming",
      "A local database connection protocol",
      "An image-editing transition effect"
    ],
    c: 1,
    r: "Machine Learning is a major subset of AI that utilizes dataset patterns to train systems to adapt and learn dynamically."
  },
  {
    q: "What learning technique trains a computer using clearly labeled datasets with correct answers provided?",
    o: ["Supervised learning", "Unsupervised learning", "Semi-unsupervised learning", "Heuristic branching"],
    c: 0,
    r: "Supervised learning trains models on labeled data, providing the correct output associations during training."
  },
  {
    q: "What learning technique provides unlabelled data, forcing the computer to discover patterns or categories by itself?",
    o: ["Supervised learning", "Unsupervised learning", "Assorted learning", "Algorithmic parsing"],
    c: 1,
    r: "Unsupervised learning works on unlabelled datasets to identify hidden structures, clusters, or patterns independently."
  },
  {
    q: "Which of the following is a classic example of supervised machine learning?",
    o: [
      "Grouping shoppers by transaction categories",
      "Classifying emails as spam or not spam using a labeled training history",
      "Discovering customer review sentiments blindly",
      "Randomly generating digital character vectors"
    ],
    c: 1,
    r: "Email spam filters use supervised learning, trained on sets of historical emails marked explicitly as 'spam' or 'ham'."
  },
  {
    q: "What are intelligent robots?",
    o: [
      "Mechanical toys with pre-wound physical springs",
      "Robots integrated with AI that use sensors to detect surroundings and adapt to environments",
      "Computers running local word processors",
      "Flat 2D animation character drawings"
    ],
    c: 1,
    r: "Intelligent robots utilize advanced sensors (cameras, microphones) and AI algorithms to explore, learn, and perform complex tasks."
  },
  {
    q: "What is Generative AI?",
    o: [
      "AI restricted to simple mathematical operations",
      "AI capable of creating original new content like text, pictures, music, or videos",
      "A database server compiling reports",
      "A network router directing packet traffic"
    ],
    c: 1,
    r: "Generative AI models are trained on vast datasets to create original, high-quality digital content (text, image, audio) from prompts."
  },
  {
    q: "Which Generative AI chatbot was developed specifically by Google?",
    o: ["ChatGPT", "Copilot", "Gemini", "Deepseek"],
    c: 2,
    r: "Gemini is Google's advanced multimodal AI assistant."
  },
  {
    q: "Which Generative AI coding and text assistant was developed by Microsoft?",
    o: ["ChatGPT", "Copilot", "Gemini", "Claude"],
    c: 1,
    r: "Copilot is Microsoft's integrated AI assistant, built for coding and productivity."
  },
  {
    q: "Which company and CEO are correctly associated with ChatGPT?",
    o: [
      "Google - Sundar Pichai",
      "Microsoft - Satya Nadella",
      "OpenAI - Sam Altman",
      "Apple - Tim Cook"
    ],
    c: 2,
    r: "ChatGPT was developed by OpenAI, led by CEO Sam Altman."
  },
  {
    q: "What are the three core ethical pillars highlighted for AI development in the syllabus?",
    o: [
      "Speed, Storage, and Cost",
      "Bias, Privacy, and Security",
      "Resolution, Frame rate, and Bitrate",
      "SaaS, PaaS, and IaaS"
    ],
    c: 1,
    r: "AI ethics centers on managing algorithmic bias, respecting user privacy, and ensuring system security."
  },
  {
    q: "What is algorithmic bias in AI?",
    o: [
      "The physical speed of deep learning models",
      "Unfair decisions or treatment of individuals based on incomplete or skewed training data",
      "The encryption methods used on passwords",
      "The layout themes used in web views"
    ],
    c: 1,
    r: "Bias occurs when the training data is incomplete or unrepresentative, causing the AI to replicate or amplify human prejudices."
  },
  {
    q: "What does IoT stand for in contemporary technology?",
    o: [
      "Intranet of Terminals",
      "Internet of Things",
      "Information of Telecommunication",
      "Integration of Technologies"
    ],
    c: 1,
    r: "IoT stands for the Internet of Things, representing networks of physical devices exchanging data automatically."
  },
  {
    q: "Which is a major real-world application of the Internet of Things (IoT)?",
    o: [
      "Compiling offline Python code scripts",
      "Smart homes, smart city garbage predictions, and smart agricultural sensors",
      "Typing characters inside WordPad",
      "Saving local files in write-only mode"
    ],
    c: 1,
    r: "IoT enables automated devices (smart thermostats, smart meters, crop sensors) to communicate over networks without human intervention."
  },
  {
    q: "What does VR stand for in extended reality technologies?",
    o: ["Vector Resolution", "Virtual Reality", "Vertical Range", "Variable Return"],
    c: 1,
    r: "VR stands for Virtual Reality, which uses technology to place users inside interactive, simulated 3D environments."
  },
  {
    q: "What does AR stand for, representing digital overlays mapped onto the real-world view?",
    o: ["Artificial Ratio", "Audio Recording", "Augmented Reality", "Aeronautic Range"],
    c: 2,
    r: "Augmented Reality (AR) projects computer-generated graphics or information onto the user's real-world environment."
  },
  {
    q: "What is Cloud Computing?",
    o: [
      "Storing records on local physical external drives",
      "A technology that allows access to services like storage, servers, and databases over the Internet",
      "A weather forecasting program running on supercomputers",
      "A protocol that assigns IPv4 addresses to nodes"
    ],
    c: 1,
    r: "Cloud computing delivers on-demand technology services (storage, processing power, databases) over the internet with pay-as-you-go pricing."
  },
  {
    q: "Which of the following are popular public cloud service providers?",
    o: [
      "VLC, Winamp, and Audacity",
      "Amazon Web Services (AWS), Microsoft Azure, and Google Cloud",
      "Skulpt, Python shell, and IDLE",
      "MySQL, PostgreSQL, and SQLite"
    ],
    c: 1,
    r: "AWS, Microsoft Azure, and Google Cloud are the top public cloud platforms globally."
  },
  {
    q: "What cloud service model allows users to run software applications over the internet without local installations (e.g., Gmail, Google Docs)?",
    o: ["SaaS (Software as a Service)", "PaaS (Platform as a Service)", "IaaS (Infrastructure as a Service)", "DBaaS (Database as a Service)"],
    c: 0,
    r: "SaaS provides complete ready-to-use software applications delivered via web browsers over the internet."
  },
  {
    q: "What cloud service model provides hosting environments and development tools for programmers (e.g., Google App Engine)?",
    o: ["SaaS", "PaaS (Platform as a Service)", "IaaS", "On-Premise"],
    c: 1,
    r: "PaaS supplies a hardware and software framework, allowing developers to build and deploy apps without managing server infrastructure."
  },
  {
    q: "What cloud service model delivers fundamental virtual machines, servers, and raw storage resources (e.g., Google Drive, OneDrive)?",
    o: ["SaaS", "PaaS", "IaaS (Infrastructure as a Service)", "BaaS"],
    c: 2,
    r: "IaaS leases raw computer infrastructure (servers, hypervisors, storage blocks) as an on-demand utility."
  },
  {
    q: "What is e-Commerce?",
    o: [
      "The process of sending emails automatically",
      "Buying and selling goods or services through the internet",
      "A database indexing algorithm",
      "A virtual reality headset device"
    ],
    c: 1,
    r: "e-Commerce (electronic commerce) involves commercial transactions conducted digitally over the internet."
  },
  {
    q: "Which is a popular e-commerce platform operating in Nepal?",
    o: ["Google Drive", "Daraz", "ChatGPT", "Audiomass"],
    c: 1,
    r: "Daraz is a prominent e-commerce website operating in Nepal and South Asia."
  },
  {
    q: "What is a major limitation or risk associated with e-commerce?",
    o: [
      "Requires in-person physical cash only",
      "Risk of online scams, fraud, and delivered products differing from photos",
      "Unavailable during weekend days",
      "Does not support electronic devices"
    ],
    c: 1,
    r: "E-commerce challenges include security threats, credit card fraud, shipping delays, and mismatched product descriptions."
  },
  {
    q: "What is e-Governance?",
    o: [
      "A program to elect computer models as representatives",
      "The use of digital devices and the internet to provide convenient government services to citizens",
      "An online gaming website",
      "An uncompressed audio database system"
    ],
    c: 1,
    r: "e-Governance leverages ICT to make government services more transparent, accessible, and efficient for citizens."
  },
  {
    q: "Which of the following is a direct example of e-governance in Nepal?",
    o: [
      "Ordering food on a restaurant delivery app",
      "Online driving license renewal and online passport applications",
      "Watching television programs",
      "Developing Python turtle graphics"
    ],
    c: 1,
    r: "Online driving license portals and passport application platforms are classic real-world e-governance solutions."
  },
  {
    q: "What is e-Education?",
    o: [
      "The manual production of paper textbooks",
      "The use of modern digital technologies and the internet to carry out teaching and learning activities",
      "A database query filtering students by grade",
      "The automatic grading of vector graphics"
    ],
    c: 1,
    r: "e-Education (electronic education) refers to using online platforms, videos, and quizzes to facilitate learning outside physical classrooms."
  },
  {
    q: "Which of the following are common e-Education tools?",
    o: [
      "Google Classroom, Zoom, and Google Meet",
      "MySQL Workbench, Skulpt, and IDLE",
      "CapCut, Pixlr X, and Audiomass",
      "Amazon AWS, Microsoft Azure, and Firebase"
    ],
    c: 0,
    r: "Learning management tools (Google Classroom) and conferencing tools (Zoom, Meet) are foundational to contemporary e-Education."
  },
  {
    q: "What is a major limitation of e-Education?",
    o: [
      "Completely flat vector pixel lines",
      "Lack of face-to-face interaction and potential technical issues affecting learning",
      "Inability to load numeric decimals",
      "Excessive cost compared to flying abroad"
    ],
    c: 1,
    r: "E-education limitations include digital divides, lack of direct human social interactions, and internet dropouts."
  },
  {
    q: "Which is a major benefit of cloud computing?",
    o: [
      "Forces you to buy expensive physical server hard disks",
      "Improves teamwork, reduces hardware costs, and keeps data safe and always available",
      "Allows simplex-only data transmission at night",
      "Solves syntax indentation errors automatically"
    ],
    c: 1,
    r: "Cloud computing eliminates capital expenditures for data centers, boosts collaboration, and ensures high availability."
  }
];

if (typeof window !== "undefined") {
  window.EVALUATION_QUESTION_BANK = EVALUATION_QUESTION_BANK;
}
