const WHATSAPP_NUMBER = "919645490736";

function resetPageScrollOnReload() {
    if (!window.performance || typeof window.performance.getEntriesByType !== "function") {
        return;
    }

    const navigation = window.performance.getEntriesByType("navigation")[0];
    if (!navigation || navigation.type !== "reload") {
        return;
    }

    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const scrollToTop = () => {
        const root = document.documentElement;
        const previousScrollBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        window.scrollTo(0, 0);
        root.style.scrollBehavior = previousScrollBehavior;
    };

    scrollToTop();
    window.addEventListener("pageshow", () => {
        window.setTimeout(() => {
            scrollToTop();
            window.history.scrollRestoration = previousScrollRestoration;
        }, 0);
    }, { once: true });
}

resetPageScrollOnReload();

function createSmartProVerifiedDetails(options) {
    const paperSize = `${options.paperSizeInches}-inch`;
    const hardwareItems = [
        ["Processor", "Dual Core 32-bit LX7, 240 MHz"],
        ["Keypad", "35 keys"],
        ["Keypad operation", "Direct press for the first function; Shift + key for the second"],
        ["Display", `${options.display} display`],
        ["Storage", "8 GB, expandable to 32 GB"],
        ["Battery", "7.4 V / 2600 mAh Li-ion; optional 5200 mAh Li-ion"],
        ["Input power / charger", options.inputPower],
        ["Dimensions", "154.40 × 258.38 × 95.04 mm"],
        ["Weight", "875 g"],
        ["Power switch", "Push to turn on; push and hold to turn off"],
        ["Paper roll holder", "Available"]
    ];

    if (options.hasBatteryCompartments) {
        hardwareItems.push(
            ["RTC battery compartment", "Available"],
            ["Main battery compartment", "Available"]
        );
    }

    return {
        image: options.image,
        paperSize,
        summary: `Portable ${paperSize} direct-thermal GST billing with Wi-Fi, Bluetooth and NGX XPOS Lite data management.`,
        description: [
            `The ${options.model} is a portable ${paperSize} direct-thermal billing machine with a 35-key keypad and ${options.display} display. Built-in 802.11n Wi-Fi and Bluetooth support wireless connectivity, with data management through the NGX XPOS Lite mobile app.`,
            "Designed for retail and food-service counters, it supports forward and reverse GST, QSR, KOT table billing and calculator billing. The app supports item and report management, database import and export, device settings and receipt configuration. The printer supports business logos and up to 10 lines each for headers and footers."
        ],
        features: [
            {
                icon: "smartphone",
                title: "Manage with XPOS Lite",
                description: "Manage items, reports and device settings; import or export the database and configure receipt labels."
            },
            {
                icon: "refresh-cw",
                title: "Over-the-air updates",
                description: "OTA supports item imports, data security and firmware updates."
            },
            {
                icon: "printer",
                title: `${options.paperSizeInches}-inch thermal printing`,
                description: "Direct-thermal printing at 45 mm per second, with logo support and up to 10 header and footer lines each."
            },
            {
                icon: "receipt",
                title: "GST and food-service billing",
                description: "Supports forward and reverse GST, QSR, KOT table billing and calculator billing."
            },
            {
                icon: "database",
                title: "Expandable storage",
                description: "8 GB storage, expandable to 32 GB."
            },
            {
                icon: "plug",
                title: "Counter peripherals",
                description: `${options.usbType} USB hub for an external POS printer, barcode scanner and keyboard; weighing scales and cash drawers can also connect.`
            }
        ],
        specificationGroups: [
            {
                title: "Hardware",
                items: hardwareItems
            },
            {
                title: "Printing",
                items: [
                    ["Method", "Direct thermal"],
                    ["Printer size", `${options.paperSizeInches} inch thermal`],
                    ["Printing speed", "45 mm/s"],
                    ["Header / footer", "Up to 10 lines each"],
                    ["Logo printing", "Supported"]
                ]
            },
            {
                title: "Connectivity",
                items: [
                    ["Wi-Fi", "Inbuilt 802.11n, up to 150 Mbps"],
                    ["Wi-Fi range", "Indoor up to 25 m; outdoor up to 75 m"],
                    ["Bluetooth", "Bluetooth LE, Bluetooth 5 and Bluetooth mesh"],
                    ["Bluetooth range", "Indoor up to 10 m; outdoor up to 25 m line of sight"],
                    ["Bluetooth data rate", "125 kbps–2 Mbps"],
                    ["Data transfer", "Via the NGX XPOS Lite mobile application"],
                    ["USB", `1 × ${options.usbType} USB hub for an external POS printer, barcode scanner and keyboard`],
                    ["Weighing scale", "Connectable; some brands may require integration"],
                    ["Cash drawer", "Connects directly to the device"]
                ]
            },
            {
                title: "Software capabilities",
                items: [
                    ["XPOS Lite app", "Item and report management, device settings, database import/export and receipt configuration"],
                    ["Item capacity", "2,000 PLUs; up to 250 items per bill"],
                    ["Billing modes", "QSR (normal/fast-food), KOT table billing and calculator billing"],
                    ["GST", "Forward and reverse GST"],
                    ["Other tax calculations", "CESS, IGST and VAT"],
                    ["OTA", "Item imports, data security and firmware updates"],
                    ["Calculation and returns", "Accurate billing and bill return/refund calculations"],
                    ["Departments, groups, tables and UDN", "100 each"],
                    ["Reports", "25+ item-wise, bill-wise, day-wise and user-wise reports"],
                    ["Receipt header/footer", "10 lines each"],
                    ["Stock maintenance", "PLU stock"],
                    ["Duplicate bills", "Current or previous bills"],
                    ["Sales price options", "3 prices with table-wise price mapping"],
                    ["Previous bill amount", "Display supported"],
                    ["Open-price billing", "Supported"],
                    ["Item editing", "Edit/delete items in the current bill"],
                    ["Easy Return Cash", "Cash calculator for change return"],
                    ["Table management", "Table merging, table shifting and guest/chair settings"],
                    ["Token printing", "Supported in QSR and KOT modes"],
                    ["Data security", "OTP sent to the owner"],
                    ["Configurable labels", "Supported"],
                    ["Configurable print labels", "Supported"],
                    ["Discounts", "Item- and bill-level discounts in rupees or percentage"],
                    ["UDN commission", "Salesperson commission supported"]
                ]
            }
        ],
        demoVideoId: options.demoVideoId,
        demoNote: `A verified ${options.model} demonstration video is not available in the project yet. This space is ready for a matching product video.`,
        brochureURL: options.brochureURL,
        faqs: [
            {
                question: `What type of receipts does the ${options.model} print?`,
                answer: `It uses ${options.paperSizeInches}-inch direct-thermal paper at 45 mm per second, supports logo printing and allows up to 10 lines each for the receipt header and footer.`
            },
            {
                question: `Can I manage the ${options.model} from a phone?`,
                answer: "The NGX XPOS Lite app supports item and report management, device settings, database import/export and receipt configuration."
            },
            {
                question: `Which billing modes does the ${options.model} support?`,
                answer: "It supports forward and reverse GST, QSR, KOT table billing and calculator billing."
            },
            {
                question: "Which external devices can connect?",
                answer: `${options.usbType} USB hub connectivity supports an external POS printer, barcode scanner and keyboard. Weighing scales and cash drawers can also be connected.`
            }
        ],
        relatedProductIds: options.relatedProductIds
    };
}

const PRODUCTS = [
    {
        id: "smart-pro-plus",
        name: "Smart Pro Plus",
        model: "SPP92TB",
        title: "Smart Pro Plus SPP92TB",
        image: "images/smart-pro-plus.png",
        imageAvailable: true,
        summary: "2-inch Table Top Billing Machine",
        price: "₹18,000",
        previousPrice: "₹23,500",
        description: "The current homepage identifies this as a 2-inch Table Top Billing Machine.",
        features: [
            "Fast & Clear Printing",
            "GST Compliant",
            "Easy to Operate",
            "Ideal for Retail & Restaurant"
        ],
        specifications: {
            "Technical specifications": "Additional specifications to be added."
        },
        applications: "Retail & restaurant, as stated on the homepage.",
        verifiedDetails: {
            image: "images/smart-pro-plus-spp92tb-cutout.png",
            summary: "Portable 2-inch direct-thermal billing with Wi-Fi, Bluetooth and XPOS Lite data management.",
            description: [
                "The SPP92TB is a portable billing machine with a 2-inch direct-thermal printer, keypad and graphic display. Built-in Wi-Fi and Bluetooth connect it with NGX XPOS Lite for data and device management.",
                "For retail counters and food-service businesses, it supports GST billing along with QSR and KOT workflows. It can print business logos and up to 10 lines of header and footer content, and supports weighing scales and cash drawers."
            ],
            features: [
                {
                    icon: "smartphone",
                    title: "Manage with XPOS Lite",
                    description: "Manage items, reports and device settings from the NGX XPOS Lite mobile app."
                },
                {
                    icon: "refresh-cw",
                    title: "Over-the-air updates",
                    description: "OTA supports item imports, data security and firmware updates."
                },
                {
                    icon: "printer",
                    title: "2-inch thermal printing",
                    description: "Direct-thermal printing at 45 mm per second, with logo support."
                },
                {
                    icon: "receipt",
                    title: "GST and food-service billing",
                    description: "Supports forward and reverse GST, plus QSR and KOT billing modes."
                },
                {
                    icon: "database",
                    title: "Expandable storage",
                    description: "8 GB onboard storage, expandable to 32 GB."
                },
                {
                    icon: "plug",
                    title: "Counter peripherals",
                    description: "Supports weighing scales and cash drawers; its USB hub can connect listed peripherals."
                }
            ],
            specificationGroups: [
                {
                    title: "Hardware",
                    items: [
                        ["Processor", "Dual Core 32-bit LX7, 240 MHz"],
                        ["Keypad", "35 keys (direct press + Shift)"],
                        ["Display", "192 × 64 graphic display"],
                        ["Storage", "8 GB, expandable to 32 GB"],
                        ["Battery", "7.4 V / 2600 mAh; optional 5200 mAh"],
                        ["Input power", "9 V / 4 A"],
                        ["Dimensions", "154.40 × 258.38 × 95.04 mm"],
                        ["Weight", "875 g"]
                    ]
                },
                {
                    title: "Printing",
                    items: [
                        ["Method", "Direct thermal"],
                        ["Printer size", "2 inch"],
                        ["Printing speed", "45 mm/s"],
                        ["Header / footer", "Up to 10 lines each"],
                        ["Logo printing", "Supported"]
                    ]
                },
                {
                    title: "Connectivity",
                    items: [
                        ["Wi-Fi", "Inbuilt 802.11n, up to 150 Mbps"],
                        ["Wi-Fi range", "Indoor 25 m; outdoor 75 m"],
                        ["Bluetooth", "Inbuilt Bluetooth LE, Bluetooth 5 and mesh"],
                        ["Bluetooth range", "Indoor 10 m; outdoor 25 m line of sight"],
                        ["Bluetooth data rate", "125 kbps–2 Mbps"],
                        ["USB", "1 × Type-A USB hub for external POS printer, barcode scanner and keyboard"],
                        ["Other connections", "Weighing scale and cash drawer"]
                    ]
                },
                {
                    title: "Software capabilities",
                    items: [
                        ["Item capacity", "2000 PLUs; up to 250 items per bill"],
                        ["Billing modes", "QSR, KOT table billing and calculator billing"],
                        ["GST", "Forward and reverse GST"],
                        ["Other tax calculations", "CESS, IGST and VAT"],
                        ["Reports", "25+ reports"],
                        ["Prices and discounts", "3 sale prices; item- and bill-level discounts in rupees or percentage"],
                        ["Table management", "Merge, shift and guest settings"],
                        ["Users", "1 member, 1 manager and 3 users"],
                        ["Departments, groups, tables and UDN", "100 each"],
                        ["Token printing", "Supported in QSR and KOT modes"],
                        ["Configurable labels", "Supported"],
                        ["Open-price billing", "Supported"],
                        ["Item editing", "Edit and delete items"],
                        ["Easy Return Cash", "Supported"],
                        ["UDN commission", "Salesperson commission supported"]
                    ]
                }
            ],
            demoVideoId: "g9jmt9Xzl8Y",
            brochureURL: "https://www.ngxtechnologies.com/brochures/smart-pro-plus-spp92tb-2-billing-machine.pdf",
            faqs: [
                {
                    question: "What type of receipts does the SPP92TB print?",
                    answer: "It uses direct-thermal 2-inch paper and prints at 45 mm per second. It also supports logo printing and up to 10 header and 10 footer lines."
                },
                {
                    question: "Can I manage the machine from a phone?",
                    answer: "NGX XPOS Lite supports item and report management, device settings, database import and export, and receipt customization. The reference does not specify supported phone operating systems."
                },
                {
                    question: "Which wireless connections are built in?",
                    answer: "The SPP92TB includes 802.11n Wi-Fi and Bluetooth LE, Bluetooth 5 and Bluetooth mesh. The listed ranges are up to 25 m indoors / 75 m outdoors for Wi-Fi and 10 m indoors / 25 m line of sight for Bluetooth."
                },
                {
                    question: "Can it connect to other counter equipment?",
                    answer: "It supports weighing scales and cash drawers. Its USB Type-A port functions as a hub for an external POS printer, barcode scanner and keyboard."
                }
            ],
            relatedProductIds: ["smart-pro-plus-spp93", "smart-pro-sp92", "smart-pro-sp93"]
        }
    },
    {
        id: "handheld-ticketing",
        name: "Handheld Ticketing Machine",
        model: "HTM210",
        title: "Handheld Ticketing Machine",
        image: "images/handheld-ticketing.png",
        imageAvailable: true,
        summary: "HTM210 handheld ticketing and billing machine with a 2-inch thermal printer and up to 1,000 receipts per charge.",
        price: "₹9,500",
        previousPrice: "₹11,000",
        description: "A lightweight handheld ticketing and billing machine with a graphic display, 7.4 V Li-ion battery and a 2-inch thermal printer. NGX lists use cases including bus ticketing, microfinance and loan collection, parking, toll plazas, van distribution and food trucks.",
        features: [
            "30-key alphanumeric keypad and 435 g listed weight",
            "Real-time clock automatically updates date and time",
            "2-inch thermal printer with paper-end sensor",
            "Battery indicator and soft-touch power key",
            "Easy paper loading and B-type USB PC interface",
            "4 GB built-in memory"
        ],
        specifications: {
            "Printer size": "2 inch",
            "Print resolution": "8 dots/mm",
            "Print speed": "50 mm/s in specifications; key features list 55 mm/s (verify)",
            "Battery": "7.4 V Li-ion, 2200 mAh",
            "Memory": "4 GB built-in"
        },
        applications: "Bus ticketing, microfinance and loan collection, parking, billing, toll plazas, van distribution and food trucks.",
        verifiedDetails: {
            image: "images/handheld-ticketing.png",
            imageCaption: "HTM210 · handheld ticketing and billing",
            paperSize: "2-inch",
            summary: "435 g handheld ticketing and billing with a 2-inch printer and up to 1,000 receipts per charge.",
            featuresHeading: "Built for ticketing on the move",
            overviewHeading: "Portable ticketing, billing and field collection",
            specificationLabel: "SYSTEM DETAILS",
            description: [
                "The NGX HTM210 is a handheld ticketing and billing machine with a graphic display, 30-key alphanumeric keypad and a 2-inch thermal printer. Its 7.4 V, 2200 mAh Li-ion battery is specified for approximately 1,000 receipts per charge.",
                "NGX lists bus ticketing, microfinance and loan collection, parking and billing, toll plazas, van distribution and food trucks among its intended uses. The device includes a real-time clock, paper-end sensor, easy paper loading and a B-type USB PC interface."
            ],
            features: [
                {
                    icon: "keyboard",
                    title: "Handheld keypad design",
                    description: "Ergonomic 30-key alphanumeric keypad; the product page lists a 435 g weight."
                },
                {
                    icon: "clock-3",
                    title: "Real-time clock",
                    description: "Automatically updates the date and time."
                },
                {
                    icon: "printer",
                    title: "2-inch thermal printing",
                    description: "203 dpi (8 dots/mm) printing, a tear bar and a print-head reliability rating of 100 km."
                },
                {
                    icon: "battery-medium",
                    title: "Up to 1,000 receipts per charge",
                    description: "7.4 V, 2200 mAh Li-ion battery with a battery-level indicator."
                },
                {
                    icon: "file-input",
                    title: "Simple field operation",
                    description: "Soft-touch power key, paper-end sensor and easy paper loading."
                },
                {
                    icon: "usb",
                    title: "PC interface and built-in memory",
                    description: "Connects to a PC through a USB B-type cable and includes 4 GB of built-in memory."
                }
            ],
            specificationGroups: [
                {
                    title: "Hardware",
                    items: [
                        ["Controller", "Microcontroller-based system; processor model not specified"],
                        ["Keypad", "30-key alphanumeric"],
                        ["Operator display", "128 × 64 pixel graphics LCD"],
                        ["Real-time clock", "Automatically updates date and time"],
                        ["Battery", "7.4 V Li-ion, 2200 mAh"],
                        ["Input power", "9.0 V, 750 mA"],
                        ["Battery indication", "Available"],
                        ["Built-in memory", "4 GB"]
                    ]
                },
                {
                    title: "Printing",
                    items: [
                        ["Method", "Thermal"],
                        ["Printer size", "2 inch"],
                        ["Print resolution", "8 dots/mm (203 dpi)"],
                        ["Printing speed", "50 mm/s in the specifications table; key features list 55 mm/s—confirm with supplier"],
                        ["Print-head reliability", "100 km"],
                        ["Cutter method", "Tear bar"],
                        ["Paper-end sensor", "Available"],
                        ["Paper loading", "Easy Paper Loading Technology"],
                        ["Print font", "English, 9 × 15 (W × H)"],
                        ["Character size", "1.5 × 3.0 mm (W × H)"],
                        ["Logo storage memory", "Maximum 4 KB"]
                    ]
                },
                {
                    title: "Connectivity and operation",
                    items: [
                        ["PC interface", "USB B-type cable"],
                        ["Power key", "Soft-touch ON/OFF key"],
                        ["Receipts per charge", "Approximately 1,000, per NGX product information"],
                        ["Offline operation", "NGX FAQ says it can work offline and sync later"]
                    ]
                },
                {
                    title: "Dimensions and weight",
                    items: [
                        ["Dimensions (L × W × H)", "229 × 82 × 48 mm"],
                        ["Weight", "435 g in specifications; key features say less than 435 g—confirm with supplier"]
                    ]
                }
            ],
            demoNote: "The NGX product page does not provide a demonstration video. This space is ready for a matching HTM210 video.",
            brochureURL: "https://www.ngxtechnologies.com/brochures/handheld-ticketing-machine-htm210.pdf",
            faqs: [
                {
                    question: "What is the HTM210 handheld machine?",
                    answer: "The HTM210 is a handheld ticketing and billing machine with a 2-inch thermal printer, a listed weight of 435 g and approximately 1,000 receipts per charge. NGX lists bus and parking ticketing, field billing and on-the-go receipts among its uses."
                },
                {
                    question: "How many tickets does the handheld machine print per charge?",
                    answer: "NGX states approximately 1,000 receipts per charge and lists 4 GB of onboard memory. Its product FAQ says it can work offline and sync later."
                },
                {
                    question: "Can the HTM210 be used as a handheld billing machine?",
                    answer: "Yes. NGX describes it as a ticketing and billing device for GST bills and receipts, including retail billing, van sales, parking and field collection."
                }
            ],
            relatedProductIds: []
        }
    },
    {
        id: "nunix-pos",
        name: "NUNIX Android Touch POS",
        model: "NUNIX",
        title: "NUNIX Android Touch POS",
        image: "images/nunix-android-touch-pos.png",
        imageAvailable: true,
        summary: "14.1-inch Android touch POS with a quad-core processor, Wi-Fi, Bluetooth and Ethernet.",
        price: "₹41,250",
        previousPrice: "₹55,000",
        description: "The NUNIX is a full-size Android touch POS terminal for retail, restaurants and service businesses.",
        features: [
            "14.1-inch 10-point capacitive touchscreen",
            "Cortex A53 1.6 GHz quad-core processor and 4 GB DDR3 RAM",
            "Wi-Fi, Bluetooth 4.0 and 10/100 Ethernet",
            "Three USB 2.0 host ports plus one USB OTG port",
            "One SD card slot and 3.5 mm audio jack",
            "Connects an external POS printer and barcode scanner over USB"
        ],
        specifications: {
            "Display": "14.1-inch TFT, 1920 × 1080",
            "Processor": "Cortex A53, 1.6 GHz quad-core",
            "RAM": "4 GB DDR3",
            "Connectivity": "Wi-Fi, Bluetooth 4.0, Ethernet and USB"
        },
        applications: "Retail, restaurants and service businesses; the NGX page also names larger restaurants and supermarkets.",
        verifiedDetails: {
            image: "images/nunix-android-touch-pos.png",
            imageCaption: "NUNIX · 14.1-inch Android touch POS",
            paperSize: "14.1-inch touchscreen",
            summary: "14.1-inch Android touchscreen POS with quad-core processing, Wi-Fi, Bluetooth and Ethernet.",
            featuresHeading: "A full-size touchscreen for busy counters",
            overviewHeading: "Android POS for retail, restaurants and service businesses",
            specificationLabel: "SYSTEM SPECIFICATIONS",
            description: [
                "The NUNIX is a full-size Android point-of-sale terminal with a 14.1-inch TFT touchscreen, Cortex A53 quad-core processor and 4 GB of DDR3 RAM. NGX positions it for retail, restaurants and service businesses.",
                "Wi-Fi, Bluetooth 4.0, Ethernet and USB connectivity support external POS printers and barcode scanners. The terminal has a 10-point capacitive touch panel, built-in speakers and an SD card slot; it does not have a receipt printer built in."
            ],
            features: [
                {
                    icon: "monitor",
                    title: "14.1-inch Full HD touchscreen",
                    description: "1920 × 1080 TFT display with a 10-point capacitive touch panel."
                },
                {
                    icon: "cpu",
                    title: "Quad-core system",
                    description: "Cortex A53 processor at 1.6 GHz with 4 GB DDR3 RAM."
                },
                {
                    icon: "smartphone",
                    title: "Android POS platform",
                    description: "Runs Android; the NGX description/specification table says Android 9.0, while its feature list says Android 6.0. Confirm the supplied version."
                },
                {
                    icon: "hard-drive",
                    title: "Expandable connectivity",
                    description: "Includes an SD card slot, three USB host ports, a USB OTG port and a 3.5 mm earphone jack."
                },
                {
                    icon: "wifi",
                    title: "Network connections",
                    description: "802.11b/g/n Wi-Fi, Bluetooth 4.0 and 10/100 Ethernet."
                },
                {
                    icon: "printer",
                    title: "Connect external POS peripherals",
                    description: "Receipt printer and barcode scanner connect over USB. There is no printer built into the terminal."
                }
            ],
            specificationGroups: [
                {
                    title: "System",
                    items: [
                        ["CPU", "Cortex A53, 1.6 GHz, quad-core"],
                        ["RAM", "4 GB DDR3"],
                        ["Storage (source discrepancy)", "System specification table: 32 GB Flash; key-feature list: 16 GB NAND Flash. Confirm the correct configuration."],
                        ["Operating system (source discrepancy)", "Description/specification table: Android 9.0; key-feature list: Android 6.0. Confirm the installed version."]
                    ]
                },
                {
                    title: "Display and touch",
                    items: [
                        ["LCD", "14.1-inch TFT"],
                        ["Resolution", "1920 × 1080"],
                        ["Visual area", "310 mm (H) × 175 mm (V)"],
                        ["Viewing angles", "45 / 45 / 20 / 45"],
                        ["Contrast ratio", "20.83402778 (as listed by NGX)"],
                        ["Brightness", "250 cd/m²"],
                        ["Screen ratio", "0.672916667 (as listed by NGX)"],
                        ["Touch panel", "10-point capacitive"]
                    ]
                },
                {
                    title: "Connectivity and audio",
                    items: [
                        ["Wi-Fi", "802.11 b/g/n"],
                        ["Bluetooth", "Bluetooth 4.0"],
                        ["Ethernet", "10M/100M port"],
                        ["USB", "3 × USB 2.0 host; 1 × USB OTG"],
                        ["SD card", "1 slot"],
                        ["Audio", "3.5 mm earphone jack"],
                        ["Loudspeaker", "2 × 1.5 W"]
                    ]
                },
                {
                    title: "Power, dimensions and environment",
                    items: [
                        ["Input", "12 V / 3 A"],
                        ["Power consumption", "25 W maximum"],
                        ["Dimensions (W × D × H)", "360 × 220 × 360 mm"],
                        ["Net weight", "2.7 kg"],
                        ["Operating condition", "0–50 °C; 20–90% RH"],
                        ["Storage condition", "20–70 °C; 10–90% RH"]
                    ]
                },
                {
                    title: "Printer and scanner connections",
                    items: [
                        ["Built-in receipt printer", "Not included"],
                        ["External POS printer", "Connects over USB"],
                        ["Barcode scanner", "Connects over USB"]
                    ]
                }
            ],
            demoNote: "The NGX product page does not provide a demonstration video. This space is ready for a matching NUNIX POS video.",
            brochureURL: "https://www.ngxtechnologies.com/brochures/android-touch-pos-nunix.pdf",
            faqs: [
                {
                    question: "What is the NUNIX POS?",
                    answer: "The NUNIX is an Android touch POS terminal with a 14.1-inch capacitive touchscreen and a quad-core processor. It runs Android apps and supports external POS printers and barcode scanners over USB."
                },
                {
                    question: "Does the NUNIX have a printer built in?",
                    answer: "No. Connect an external POS printer over USB. A barcode scanner can connect the same way."
                }
            ],
            relatedProductIds: ["windows-touch-pos"]
        }
    },
    {
        id: "palmtec-amphibia",
        name: "Palmtec Amphibia",
        model: "",
        title: "Palmtec Amphibia",
        image: "images/palmtec-amphibia.png",
        imageAvailable: true,
        summary: "Product details to be added.",
        price: "₹10,500",
        previousPrice: "₹12,000"
    },
    {
        id: "smart-pro-sp92",
        name: "Smart Pro",
        model: "SP92TB",
        title: "Smart Pro SP92TB",
        image: "images/smart-pro-sp92.png",
        imageAvailable: true,
        summary: "Product details to be added.",
        price: "₹14,000",
        previousPrice: "₹16,500",
        verifiedDetails: createSmartProVerifiedDetails({
            model: "SP92TB",
            paperSizeInches: 2,
            display: "16 × 2 character",
            inputPower: "5 V / 2 A travel adapter",
            usbType: "Type-C",
            image: "images/smart-pro-sp92.png",
            demoVideoId: "g9jmt9Xzl8Y",
            hasBatteryCompartments: true,
            brochureURL: "https://www.ngxtechnologies.com/brochures/smart-pro-sp92tb-2.pdf",
            relatedProductIds: ["smart-pro-sp93", "smart-pro-plus-spp93", "smart-pro-plus"]
        })
    },
    {
        id: "smart-pro-sp93",
        name: "Smart Pro",
        model: "SP93TB",
        title: "Smart Pro SP93TB",
        image: "images/smart-pro-sp93.png",
        imageAvailable: true,
        summary: "Product details to be added.",
        price: "₹17,000",
        previousPrice: "₹17,500",
        verifiedDetails: createSmartProVerifiedDetails({
            model: "SP93TB",
            paperSizeInches: 3,
            display: "16 × 2 character",
            inputPower: "5 V / 2 A travel adapter",
            usbType: "Type-C",
            image: "images/smart-pro-sp93.png",
            demoVideoId: "g9jmt9Xzl8Y",
            hasBatteryCompartments: true,
            brochureURL: "https://www.ngxtechnologies.com/brochures/smart-pro-sp92tb-3.pdf",
            relatedProductIds: ["smart-pro-sp92", "smart-pro-plus-spp93", "smart-pro-plus"]
        })
    },
    {
        id: "thermal-paper-roll-2-inch",
        name: "Thermal Paper Roll",
        model: "57mm",
        title: "Thermal Paper Roll 2 Inch (57mm)",
        image: "images/thermal-paper-roll-2-inch-57mm-cutout.png",
        imageAvailable: true,
        summary: "57 mm premium thermal receipt roll",
        price: "₹13",
        previousPrice: "₹15",
        description: "Premium-quality 57 mm direct thermal paper for clear, reliable and jam-free receipt printing.",
        features: [
            "57 mm paper width",
            "Sharp, clear print quality",
            "No ink or ribbon required",
            "Smooth, jam-free feeding"
        ],
        specifications: {
            "Paper width": "57 mm",
            "Paper type": "Direct thermal paper",
            "Printing method": "Inkless thermal",
            "Color": "White"
        },
        applications: "Bus ticketing, parking, hotels, restaurants, retail, pharmacies and 57 mm thermal printers."
    },
    {
        id: "thermal-paper-roll-3-inch",
        name: "Thermal Paper Roll",
        model: "79mm",
        title: "Thermal Paper Roll 3 Inch (79mm)",
        image: "images/thermal-paper-roll-3-inch-79mm-cutout.png",
        imageAvailable: true,
        summary: "79 mm premium thermal receipt roll",
        price: "₹40",
        previousPrice: "₹45",
        description: "Premium-quality 79 mm direct thermal paper for sharp, smudge-free and reliable receipt printing.",
        features: [
            "Approximately 79 mm paper width",
            "Smudge-free printing",
            "Smooth, jam-free feeding",
            "No ink or ribbon required"
        ],
        specifications: {
            "Paper width": "3 inch (approximately 79–80 mm)",
            "Paper type": "Direct thermal paper",
            "Printing method": "Inkless thermal",
            "Color": "White"
        },
        applications: "Bus ticketing, parking, hotels, restaurants, retail, supermarkets and 3-inch thermal printers."
    },
    {
        id: "smart-billing-software",
        name: "Smart Billing Software",
        model: "",
        title: "Smart Billing Software",
        image: "images/smart-billing-software.png",
        imageAvailable: true,
        summary: "Complete business management software with mobile app",
        price: "₹4,500",
        previousPrice: "₹6,500",
        description: "Business management software for inventory, van sales, billing and complete accounting with a mobile app.",
        features: [
            "Inventory management",
            "Van sales management",
            "Billing and accounting",
            "Mobile app access"
        ],
        specifications: {
            "Product type": "Business management software"
        },
        applications: "Retail stores, wholesale businesses, distribution networks and van sales operations."
    },
    {
        id: "bluetooth-desktop-receipt-printer",
        name: "Bluetooth Desktop Receipt Printer",
        model: "UTKARSH 2.0 Ultra Premium",
        title: "Bluetooth Desktop Receipt Printer",
        image: "images/bluetooth-desktop-receipt-printer-cutout.png",
        imageAvailable: true,
        summary: "80 mm high-speed desktop receipt printer",
        price: "₹7,500",
        previousPrice: "₹9,800",
        description: "The UTKARSH 2.0 Ultra Premium is an 80 mm desktop thermal receipt printer with Bluetooth, USB and Ethernet connectivity.",
        features: [
            "Bluetooth, USB and Ethernet",
            "203 DPI print resolution",
            "In-built auto-cutter",
            "Drop-in paper loading",
            "BIS certified"
        ],
        specifications: {
            "Printer width": "80 mm",
            "Print resolution": "203 DPI",
            "Printing technology": "Direct thermal",
            "Connectivity": "Bluetooth, USB and Ethernet"
        },
        applications: "Retail, restaurants, hospitals, logistics, supermarkets and e-governance counters."
    },
    {
        id: "windows-touch-pos",
        name: "Windows Touch POS Machine",
        model: "NGX",
        title: "Windows Touch POS Machine",
        image: "images/windows-touch-pos-machine-cutout.png",
        imageAvailable: true,
        summary: "15.6-inch Windows touch POS with an i3 processor, 8 GB RAM and 128 GB SSD.",
        price: "₹53,000",
        previousPrice: "₹55,000",
        description: "A 15.6-inch Windows POS terminal for counters using Tally, Marg, Busy or other Windows ERP and billing software.",
        features: [
            "Windows 10 64-bit support",
            "15.6-inch capacitive touchscreen",
            "i3 quad-core processor, 8 GB DDR3 RAM and 128 GB SSD",
            "Ethernet, dual-band Wi-Fi and Bluetooth 4.0",
            "Four USB 3.0 ports, serial, VGA and HDMI",
            "Supports external POS printer and barcode scanner"
        ],
        specifications: {
            "Display": "15.6-inch LCD, 1366 × 768",
            "Processor": "i3 quad-core",
            "Memory and storage": "8 GB DDR3 RAM, 128 GB SSD",
            "Operating system": "Windows 10, 64-bit",
            "Connectivity": "Ethernet, Wi-Fi, Bluetooth 4.0 and USB"
        },
        applications: "Retail and other counters using Tally, Marg, Busy or another Windows ERP or billing application.",
        verifiedDetails: {
            image: "images/windows-touch-pos-machine-cutout.png",
            imageCaption: "Windows Touch POS · 15.6-inch touchscreen terminal",
            paperSize: "15.6-inch touchscreen",
            summary: "15.6-inch Windows POS terminal for counters running Tally, Marg, Busy or other Windows ERP software.",
            featuresHeading: "A POS terminal that runs your Windows ERP",
            overviewHeading: "Windows billing software on a touchscreen terminal",
            specificationLabel: "SYSTEM SPECIFICATIONS",
            description: [
                "The NGX Windows Touch POS is an all-in-one Windows terminal for counters that already use Windows ERP or billing software. Its 15.6-inch capacitive touchscreen, i3 quad-core processor, 8 GB DDR3 RAM and 128 GB SSD are specified to run Tally, Marg, Busy or other Windows billing software.",
                "The terminal includes Ethernet, Wi-Fi, Bluetooth and four USB 3.0 ports, plus serial, VGA and HDMI connections. It does not have a receipt printer built in; an external POS printer and barcode scanner connect over USB."
            ],
            features: [
                {
                    icon: "monitor",
                    title: "15.6-inch capacitive display",
                    description: "LCD touchscreen with 1366 × 768 pixel maximum resolution and 250-nit brightness."
                },
                {
                    icon: "cpu",
                    title: "Desktop-class Windows system",
                    description: "i3 quad-core processor, 8 GB DDR3 memory and a 128 GB SSD."
                },
                {
                    icon: "app-window",
                    title: "Use your existing Windows software",
                    description: "Supports Windows 10 64-bit and runs Tally, Marg, Busy or other compatible Windows ERP and billing software."
                },
                {
                    icon: "usb",
                    title: "Multiple I/O ports",
                    description: "Four USB 3.0 ports, one DB9 serial port, one network port, VGA, HDMI and audio."
                },
                {
                    icon: "wifi",
                    title: "Wired and wireless networking",
                    description: "Ethernet, 2.4/5 GHz 802.11 Wi-Fi and Bluetooth 4.0."
                },
                {
                    icon: "printer",
                    title: "Connect a receipt printer",
                    description: "Receipt printer and barcode scanner connect externally over USB; no printer is built into the terminal."
                }
            ],
            specificationGroups: [
                {
                    title: "System",
                    items: [
                        ["Processor", "i3 quad-core"],
                        ["System memory", "8 GB DDR3"],
                        ["Storage", "128 GB SSD"],
                        ["Supported operating system", "Windows 10, 64-bit"]
                    ]
                },
                {
                    title: "Display and touch",
                    items: [
                        ["LCD size", "15.6 inch"],
                        ["Maximum resolution", "1366 × 768 px"],
                        ["Brightness", "250 nits"],
                        ["Touch screen", "Capacitive"]
                    ]
                },
                {
                    title: "Ports and connectivity",
                    items: [
                        ["USB", "4 × USB 3.0"],
                        ["Serial (DB9)", "1 port"],
                        ["Network", "1 port"],
                        ["VGA", "1 port"],
                        ["HDMI", "1 port"],
                        ["Audio", "Available"],
                        ["Wireless network", "2.4/5 GHz 802.11 Wi-Fi"],
                        ["Bluetooth", "Bluetooth 4.0"]
                    ]
                },
                {
                    title: "Power, dimensions and environment",
                    items: [
                        ["Power adapter", "110–240 V AC to DC 12 V / 5 A"],
                        ["Dimensions (W × D × H)", "43 × 17 × 40 cm"],
                        ["Operating temperature", "5–40 °C"],
                        ["Storage temperature", "−20–55 °C"]
                    ]
                },
                {
                    title: "Peripheral compatibility",
                    items: [
                        ["Built-in receipt printer", "Not included"],
                        ["External POS printer", "Connects over USB"],
                        ["Barcode scanner", "Connects over USB"]
                    ]
                }
            ],
            demoNote: "The NGX product page does not provide a demonstration video. This space is ready for a matching Windows Touch POS video.",
            brochureURL: "https://www.ngxtechnologies.com/brochures/windows-touch-pos.pdf",
            faqs: [
                {
                    question: "What is a Windows POS machine?",
                    answer: "It is an all-in-one point-of-sale terminal running Windows. This touchscreen terminal can run compatible Windows billing software such as Tally, Marg, Busy or another ERP."
                },
                {
                    question: "How much does a Windows Touch POS cost?",
                    answer: "See the current Divine Technologies price shown above or contact Divine Technologies to confirm current pricing and availability."
                },
                {
                    question: "Does the Windows Touch POS come with billing software?",
                    answer: "The terminal supports Windows 10 and runs compatible billing software you install, such as Tally, Marg, Busy or your own Windows ERP. The NGX page does not state that billing software is bundled."
                },
                {
                    question: "Windows POS machine or Android POS—which should I choose?",
                    answer: "The Windows Touch POS is intended for counters that already use Windows ERP software. The NUNIX Android Touch POS runs Android billing apps. Both can connect an external POS printer over USB."
                },
                {
                    question: "Does the Windows Touch POS have a printer built in?",
                    answer: "No. An external receipt printer, such as a compatible NGX POS printer, connects over USB. A barcode scanner can also connect over USB."
                },
                {
                    question: "Is the Windows Touch POS a complete Windows POS system?",
                    answer: "It is an all-in-one Windows touchscreen PC for point-of-sale use. Connect a compatible POS printer and barcode scanner over USB and install the Windows billing or ERP software you use."
                }
            ],
            relatedProductIds: ["nunix-pos"]
        }
    },
    {
        id: "smart-pro-plus-spp93",
        name: "Smart Pro Plus",
        model: "SPP93TB",
        title: "Smart Pro Plus SPP93TB",
        image: "images/smart-pro-plus-spp93tb-cutout.png",
        imageAvailable: true,
        summary: "3-inch portable direct thermal billing machine",
        price: "₹21,000",
        previousPrice: "₹28,000",
        description: "The NGX Smart Pro Plus SPP93TB is a portable 3-inch direct thermal billing machine with GST-ready billing and remote data management.",
        features: [
            "3-inch direct thermal printing",
            "GST-ready billing",
            "Remote data management",
            "Over-the-air firmware updates",
            "NGX XPOS Lite app operation"
        ],
        specifications: {
            "Printer width": "3 inch",
            "Printing technology": "Direct thermal",
            "Model": "SPP93TB"
        },
        applications: "Retail, restaurants, grocery stores and portable 3-inch billing.",
        verifiedDetails: createSmartProVerifiedDetails({
            model: "SPP93TB",
            paperSizeInches: 3,
            display: "192 × 64 graphic",
            inputPower: "9 V / 4 A",
            usbType: "Type-A",
            image: "images/smart-pro-plus-spp93tb-cutout.png",
            demoVideoId: "mnHC4Uii2iw",
            hasBatteryCompartments: false,
            brochureURL: "https://www.ngxtechnologies.com/brochures/smart-pro-plus-spp93tb-3-billing-machine.pdf",
            relatedProductIds: ["smart-pro-plus", "smart-pro-sp92", "smart-pro-sp93"]
        })
    }
];

const PRODUCT_BY_ID = new Map(PRODUCTS.map(product => [product.id, product]));

function createWhatsAppURL(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function createProductEnquiryMessage(product) {
    return `Hello Divine Technologies, I am interested in the ${product.title}. Please share the complete product details, specifications and pricing.`;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
    }[character]));
}

function productDetailURL(product) {
    return `product.html?product=${encodeURIComponent(product.id)}`;
}

function productImagePlaceholder(product, className) {
    if (product.imageAvailable) {
        let imageSource = product.image;
        let sizeClass = "";

        if (product.id === "smart-pro-plus" && className === "product-detail-image-placeholder") {
            imageSource = "images/smart-pro-plus-spp92tb-cutout.png";
        } else if (product.id === "smart-pro-plus") {
            sizeClass = " smart-pro-plus-image";
        }

        return `<img class="${className} product-photo${sizeClass}" src="${escapeHTML(imageSource)}" alt="${escapeHTML(product.title)}" loading="lazy" decoding="async">`;
    }

    return `<div class="${className} image-placeholder" role="img" aria-label="${escapeHTML(product.title)} image unavailable">
        <span>Product image unavailable</span>
        <small>${escapeHTML(product.image)}</small>
    </div>`;
}

function renderProductCard(product, includeWhatsapp = false) {
    const detailURL = productDetailURL(product);
    const missingIds = new Set([
        "thermal-paper-roll-2-inch",
        "thermal-paper-roll-3-inch",
        "smart-billing-software",
        "bluetooth-desktop-receipt-printer",
        "windows-touch-pos",
        "smart-pro-plus-spp93"
    ]);
    const newCardClass = missingIds.has(product.id) ? " new-product-card" : "";
    const whatsappButton = includeWhatsapp && missingIds.has(product.id)
        ? `<a href="#" class="whatsapp-product" data-product-enquiry="${escapeHTML(product.id)}"
               aria-label="WhatsApp enquiry for ${escapeHTML(product.title)}">
                <img src="images/whatsapp.svg" alt="">
                <span>WHATSAPP</span>
            </a>`
        : "";

    return `<article class="product-card${newCardClass}" data-name="${escapeHTML(product.title.toLowerCase())}">
        <a href="${detailURL}" class="product-image" aria-label="View ${escapeHTML(product.title)} details">
            ${productImagePlaceholder(product, "catalogue-image-placeholder")}
        </a>
        <h3><a href="${detailURL}">${escapeHTML(product.title)}</a></h3>
        <p class="product-summary">${escapeHTML(product.summary)}</p>
        <div class="price">
            <strong>${escapeHTML(product.price)}</strong>
            <del>${escapeHTML(product.previousPrice)}</del>
        </div>
        <div class="product-actions">
            <a href="${detailURL}" class="more-info-button" aria-label="More info about ${escapeHTML(product.title)}">
                <span>More Info</span>
            </a>
            ${whatsappButton}
        </div>
    </article>`;
}

function renderCatalogue() {
    const catalogue = document.querySelector("[data-catalogue-grid]");
    if (!catalogue) {
        return;
    }

    catalogue.innerHTML = PRODUCTS.map(product => renderProductCard(product, false)).join("");
}

function renderHomepageMissingProducts() {
    const group = document.querySelector(".product-track-group");
    if (!group) {
        return;
    }

    const missingIds = [
        "thermal-paper-roll-2-inch",
        "thermal-paper-roll-3-inch",
        "smart-billing-software",
        "bluetooth-desktop-receipt-printer",
        "windows-touch-pos",
        "smart-pro-plus-spp93"
    ];

    missingIds.forEach(id => {
        const product = PRODUCT_BY_ID.get(id);
        if (product) {
            group.insertAdjacentHTML("beforeend", renderProductCard(product));
        }
    });
}

function renderProductDetails() {
    const container = document.querySelector("[data-product-details]");
    if (!container) {
        return;
    }

    const productId = new URLSearchParams(window.location.search).get("product");
    const product = PRODUCT_BY_ID.get(productId);

    if (!product) {
        container.innerHTML = `<div class="notice-card">
            <h1>Product not found</h1>
            <p>Please choose a product from the catalogue.</p>
            <a class="button primary-button" href="shop.html">Browse Products</a>
        </div>`;
        return;
    }

    document.title = `${product.title} | Divine Technologies`;

    if (product.verifiedDetails) {
        renderVerifiedProductDetails(container, product);
        return;
    }

    const features = product.features || ["Product features to be added."];
    const specifications = Object.entries(product.specifications || {
        "Product specifications": "To be confirmed by Divine Technologies."
    });
    const model = product.model || "Model information to be added.";
    const description = product.description || "A verified product description has not been provided in the current project files.";
    const applications = product.applications || "Suitable applications to be confirmed by Divine Technologies.";

    container.innerHTML = `<nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="index.html">Home</a><span>/</span><a href="shop.html">Shop</a><span>/</span><span>${escapeHTML(product.title)}</span>
    </nav>
    <div class="product-detail-layout">
        <div class="product-detail-media">
            ${productImagePlaceholder(product, "product-detail-image-placeholder")}
            <p class="media-note">Additional product images are not available in the current project.</p>
        </div>
        <div class="product-detail-intro">
            <p class="eyebrow">PRODUCT DETAILS</p>
            <h1>${escapeHTML(product.title)}</h1>
            <p class="product-model">${escapeHTML(model)}</p>
            <p class="detail-summary">${escapeHTML(product.summary)}</p>
            <div class="detail-price">
                <strong>${escapeHTML(product.price)}</strong>
                <del>${escapeHTML(product.previousPrice)}</del>
            </div>
            <p class="detail-description">${escapeHTML(description)}</p>
            <a href="#" class="button whatsapp-button detail-enquiry" data-product-enquiry="${escapeHTML(product.id)}">
                <img class="whatsapp-enquiry-icon" src="images/whatsapp.svg" alt="">
                Enquire about this product on WhatsApp
            </a>
        </div>
    </div>
    <div class="product-information-grid">
        <section class="information-panel">
            <h2>Key Features</h2>
            <ul>${features.map(feature => `<li>${escapeHTML(feature)}</li>`).join("")}</ul>
        </section>
        <section class="information-panel">
            <h2>Technical Specifications</h2>
            <dl>${specifications.map(([label, value]) => `<div><dt>${escapeHTML(label)}</dt><dd>${escapeHTML(value)}</dd></div>`).join("")}</dl>
        </section>
        <section class="information-panel">
            <h2>Interfaces & Connectivity</h2>
            <p>To be confirmed by Divine Technologies.</p>
        </section>
        <section class="information-panel">
            <h2>Applications</h2>
            <p>${escapeHTML(applications)}</p>
        </section>
        <section class="information-panel">
            <h2>Warranty</h2>
            <p>Warranty terms are not specified in the current project files. Please confirm with Divine Technologies.</p>
        </section>
        <section class="information-panel">
            <h2>Manuals & Demonstrations</h2>
            <p>No product manual or verified demonstration video is available in the current project.</p>
        </section>
    </div>`;

    bindProductEnquiryLinks(container);
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function renderVerifiedProductDetails(container, product) {
    const details = product.verifiedDetails;
    const paperSize = details.paperSize || "2-inch";
    const imageCaption = details.imageCaption || `${product.model} · ${paperSize} model`;
    const featuresHeading = details.featuresHeading || "Built for connected billing";
    const overviewHeading = details.overviewHeading || "Practical billing for retail and food service";
    const specificationLabel = details.specificationLabel || `MODEL ${product.model}`;
    const imageContent = details.image
        ? `<img class="verified-product-image" src="${escapeHTML(details.image)}" alt="${escapeHTML(product.title)}" loading="eager" decoding="async">`
        : `<div class="verified-product-image-missing" role="img" aria-label="${escapeHTML(product.title)} product image">Product image will be added</div>`;
    const relatedProducts = details.relatedProductIds
        .map(id => PRODUCT_BY_ID.get(id))
        .filter(Boolean);

    container.innerHTML = `<nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="index.html">Home</a><span>/</span><a href="shop.html">Shop</a><span>/</span><span>${escapeHTML(product.title)}</span>
    </nav>
    <div class="product-detail-verified">
        <div class="verified-sticky-layout">
            <aside class="verified-product-sticky-media" aria-label="${escapeHTML(product.title)} product image">
                <div class="verified-product-image-frame">
                    ${imageContent}
                </div>
                <p class="verified-gallery-caption">${escapeHTML(imageCaption)}</p>
            </aside>
            <div class="verified-product-scroll">
                <section class="verified-product-intro" aria-labelledby="product-title">
                <p class="eyebrow">PRODUCT DETAILS</p>
                <h1 id="product-title">${escapeHTML(product.title)}</h1>
                <p class="product-model">Model: ${escapeHTML(product.model)}</p>
                <p class="detail-summary">${escapeHTML(details.summary)}</p>
                <div class="detail-price">
                    <strong>${escapeHTML(product.price)}</strong>
                    <del>${escapeHTML(product.previousPrice)}</del>
                </div>
                <p class="verified-availability">Contact us to confirm current availability.</p>
                <div class="verified-product-actions">
                    <a href="#" class="button whatsapp-button detail-enquiry" data-product-enquiry="${escapeHTML(product.id)}">
                        <img class="whatsapp-enquiry-icon" src="images/whatsapp.svg" alt="">
                        Enquire about this product on WhatsApp
                    </a>
                    <a class="verified-brochure-link" href="${escapeHTML(details.brochureURL)}" target="_blank" rel="noopener noreferrer">
                        <i data-lucide="file-down" aria-hidden="true"></i>
                        Download product brochure (PDF)
                    </a>
                </div>
                </section>

        <section class="verified-product-section" aria-labelledby="verified-features-heading" data-product-scroll-reveal>
            <div class="verified-section-heading">
                <p class="eyebrow">AT A GLANCE</p>
                <h2 id="verified-features-heading">${escapeHTML(featuresHeading)}</h2>
            </div>
            <div class="verified-feature-grid">
                ${details.features.map(feature => `<article class="verified-feature">
                    <span class="verified-feature-icon"><i data-lucide="${escapeHTML(feature.icon)}" aria-hidden="true"></i></span>
                    <div><h3>${escapeHTML(feature.title)}</h3><p>${escapeHTML(feature.description)}</p></div>
                </article>`).join("")}
            </div>
        </section>

        <section class="verified-product-section verified-description-section" aria-labelledby="verified-description-heading" data-product-scroll-reveal>
            <div>
                <p class="eyebrow">PRODUCT OVERVIEW</p>
                <h2 id="verified-description-heading">${escapeHTML(overviewHeading)}</h2>
            </div>
            <div class="verified-description-copy">
                ${details.description.map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join("")}
            </div>
        </section>
            </div>
        </div>

        <div class="verified-product-followup">
        <section class="verified-product-section verified-specifications-section" aria-labelledby="verified-specs-heading" data-product-scroll-reveal>
            <div class="verified-section-heading">
                <p class="eyebrow">${escapeHTML(specificationLabel)}</p>
                <h2 id="verified-specs-heading">Technical specifications</h2>
            </div>
            <div class="verified-specification-grid">
                ${details.specificationGroups.map(group => `<section class="verified-specification-group">
                    <h3>${escapeHTML(group.title)}</h3>
                    <dl>${group.items.map(([label, value]) => `<div><dt>${escapeHTML(label)}</dt><dd>${escapeHTML(value)}</dd></div>`).join("")}</dl>
                </section>`).join("")}
            </div>
        </section>

        <section class="verified-product-section verified-demo-section" aria-labelledby="verified-demo-heading" data-product-scroll-reveal>
            <div class="verified-section-heading">
                <p class="eyebrow">PRODUCT DEMONSTRATION</p>
                <h2 id="verified-demo-heading">See the ${escapeHTML(product.model)} in action</h2>
            </div>
            ${details.demoVideoId
                ? `<div class="verified-demo-video">
                    <iframe
                        src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(details.demoVideoId)}?autoplay=1&mute=1&playsinline=1"
                        title="${escapeHTML(product.model)} product demonstration video"
                        allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        referrerpolicy="${window.location.protocol === 'https:' ? 'no-referrer-when-downgrade' : 'strict-origin-when-cross-origin'}"
                        loading="lazy"
                        allowfullscreen></iframe>
                </div>
                <a class="button primary-button verified-demo-watch-link"
                    href="https://youtu.be/${encodeURIComponent(details.demoVideoId)}"
                    target="_blank"
                    rel="noopener noreferrer">Watch this video on YouTube</a>`
                : `<div class="verified-demo-placeholder">
                    <i data-lucide="circle-play" aria-hidden="true"></i>
                    <p>${escapeHTML(details.demoNote)}</p>
                </div>`}
        </section>

        <section class="verified-product-section" aria-labelledby="verified-faq-heading" data-product-scroll-reveal>
            <div class="verified-section-heading">
                <p class="eyebrow">PRODUCT HELP</p>
                <h2 id="verified-faq-heading">Frequently asked questions</h2>
            </div>
            <div class="verified-faq-list">
                ${details.faqs.map(faq => `<details class="verified-faq">
                    <summary>${escapeHTML(faq.question)}</summary>
                    <p>${escapeHTML(faq.answer)}</p>
                </details>`).join("")}
            </div>
        </section>

        ${relatedProducts.length ? `<section class="verified-product-section verified-related-section" aria-labelledby="verified-related-heading" data-product-scroll-reveal>
            <div class="verified-section-heading">
                <p class="eyebrow">FROM THE SAME PRODUCT FAMILY</p>
                <h2 id="verified-related-heading">You may also consider</h2>
            </div>
            <div class="product-grid catalogue-grid verified-related-grid">${relatedProducts.map(related => renderProductCard(related)).join("")}</div>
        </section>` : ""}
        </div>
    </div>`;

    bindProductEnquiryLinks(container);
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function initializeProductDetailReveal() {
    const root = document.querySelector(".product-detail-verified");
    const sections = root && Array.from(root.querySelectorAll("[data-product-scroll-reveal]"));
    if (!sections || !sections.length ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        typeof IntersectionObserver !== "function") {
        return;
    }

    root.classList.add("has-scroll-reveal");
    let remainingSections = sections.length;
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("is-scroll-visible");
            observer.unobserve(entry.target);
            remainingSections -= 1;
        });

        if (remainingSections === 0) {
            observer.disconnect();
        }
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });

    sections.forEach(section => observer.observe(section));
}

function bindProductEnquiryLinks(root = document) {
    root.querySelectorAll("[data-product-enquiry]").forEach(link => {
        const product = PRODUCT_BY_ID.get(link.dataset.productEnquiry);
        if (!product) {
            console.error(`Unknown product enquiry ID: ${link.dataset.productEnquiry}`);
            return;
        }

        link.href = createWhatsAppURL(createProductEnquiryMessage(product));
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    });

    root.querySelectorAll("[data-whatsapp]").forEach(link => {
        link.href = createWhatsAppURL(link.dataset.whatsapp);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    });
}

function initializeContactForm() {
    const form = document.querySelector("[data-contact-form]");
    if (!form) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = new FormData(form);
        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const message = String(formData.get("message") || "").trim();
        const enquiry = [
            "Hello Divine Technologies, I would like to enquire.",
            "",
            `Name: ${name}`,
            `Email: ${email}`,
            "",
            "Message:",
            message
        ].join("\n");

        window.location.href = createWhatsAppURL(enquiry);
    });
}

function initializeProductSpotlight() {
    const stage = document.querySelector("[data-product-spotlight]");
    if (!stage) {
        return;
    }

    const compactSpotlightProductIds = new Set([
        "handheld-ticketing",
        "nunix-pos",
        "palmtec-amphibia",
        "bluetooth-desktop-receipt-printer",
        "windows-touch-pos",
        "smart-billing-software"
    ]);
    const products = PRODUCTS.filter(product => product.imageAvailable && product.image);
    if (!products.length) {
        console.error("Product spotlight requires at least one available product image.");
        return;
    }

    const artwork = stage.querySelector("[data-spotlight-art]");
    const layers = products.slice(0, 2).map(() => {
        const figure = document.createElement("figure");
        figure.className = "cinematic-product-art";
        const image = document.createElement("img");
        image.decoding = "async";
        figure.append(image);
        artwork.append(figure);
        return figure;
    });

    const preloadedImages = products.map(product => {
        const preload = new Image();
        preload.src = product.image;
        return preload;
    });

    let activeLayer = 0;
    let activeProduct = 0;
    let rotationTimer;
    let isTransitioning = false;
    let replayAfterTransition = false;
    let heroVisible = typeof IntersectionObserver !== "function";
    let hasEnteredHero = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const scheduleNext = (delay = 1500) => {
        window.clearTimeout(rotationTimer);
        if (reducedMotion.matches || document.hidden || !heroVisible) {
            return;
        }
        rotationTimer = window.setTimeout(showNext, delay);
    };

    const showNext = () => {
        if (!heroVisible || document.hidden || reducedMotion.matches || isTransitioning) {
            return;
        }

        const nextProduct = (activeProduct + 1) % products.length;
        const nextLayer = 1 - activeLayer;
        const outgoing = layers[activeLayer];
        const incoming = layers[nextLayer];
        const incomingImage = incoming.querySelector("img");

        isTransitioning = true;
        incomingImage.src = preloadedImages[nextProduct].src;
        incomingImage.alt = products[nextProduct].title;
        incoming.classList.toggle("is-compact-product", compactSpotlightProductIds.has(products[nextProduct].id));
        incoming.classList.add("is-entering");

        window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
                incoming.classList.remove("is-entering");
                incoming.classList.add("is-active");
                outgoing.classList.remove("is-active");
                outgoing.classList.add("is-leaving");
            });
        });

        activeProduct = nextProduct;
        activeLayer = nextLayer;
        stage.setAttribute("aria-label", `${products[activeProduct].title}, featured product`);

        window.setTimeout(() => {
            outgoing.classList.remove("is-leaving");
            isTransitioning = false;
            const delay = replayAfterTransition ? 0 : 1500;
            replayAfterTransition = false;
            scheduleNext(delay);
        }, 1100);
    };

    const firstImage = layers[0].querySelector("img");
    firstImage.src = products[0].image;
    firstImage.alt = products[0].title;
    layers[0].classList.toggle("is-compact-product", compactSpotlightProductIds.has(products[0].id));
    layers[0].classList.add("is-active");
    stage.setAttribute("aria-label", `${products[0].title}, featured product`);

    document.addEventListener("visibilitychange", () => {
        window.clearTimeout(rotationTimer);
        if (!document.hidden) {
            scheduleNext(1500);
        }
    });

    if (typeof IntersectionObserver === "function") {
        const hero = stage.closest(".cinematic-hero") || stage;
        const observer = new IntersectionObserver(entries => {
            const isVisible = entries.some(entry => entry.isIntersecting);
            if (isVisible === heroVisible) {
                return;
            }

            heroVisible = isVisible;
            if (!heroVisible) {
                window.clearTimeout(rotationTimer);
                return;
            }

            if (hasEnteredHero) {
                if (isTransitioning) {
                    replayAfterTransition = true;
                } else {
                    scheduleNext(0);
                }
                return;
            }

            hasEnteredHero = true;
            scheduleNext();
        }, { threshold: 0.15 });

        observer.observe(hero);
    } else {
        scheduleNext();
    }
}

function initializeSoftwareFeatureReveal() {
    const stage = document.querySelector("[data-software-image-stage]");
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        typeof IntersectionObserver !== "function") {
        return;
    }

    const masks = Array.from(stage.querySelectorAll("[data-software-feature-mask]"));
    const section = stage.closest(".software-card");
    if (!masks.length || !section) {
        return;
    }

    stage.classList.add("is-sequential");

    const revealDuration = 500;
    const staggerDelay = 350;
    const visibleHold = 2500;
    const resetDuration = 550;
    let cycleTimer;

    const schedule = (callback, delay) => {
        window.clearTimeout(cycleTimer);
        cycleTimer = window.setTimeout(() => {
            cycleTimer = undefined;
            callback();
        }, delay);
    };

    const resetCycle = () => {
        masks.forEach(mask => mask.classList.remove("is-revealed"));
        schedule(() => revealFeature(0), resetDuration);
    };

    const revealFeature = index => {
        masks[index].classList.add("is-revealed");
        if (index < masks.length - 1) {
            schedule(() => revealFeature(index + 1), staggerDelay);
        } else {
            schedule(resetCycle, revealDuration + visibleHold);
        }
    };

    const observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) {
            return;
        }

        observer.disconnect();
        revealFeature(0);
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -10% 0px"
    });

    observer.observe(section);
}

function initializeBrandShowcase() {
    const section = document.querySelector("[data-brand-showcase]");
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    if (typeof IntersectionObserver !== "function") {
        section.classList.add("is-in-view");
        return;
    }

    const observer = new IntersectionObserver(entries => {
        section.classList.toggle(
            "is-in-view",
            entries.some(entry => entry.isIntersecting)
        );
    }, { threshold: 0.01 });

    observer.observe(section);
}

function initializeAboutReveal() {
    const elements = document.querySelectorAll("[data-about-reveal]");
    if (!elements.length) {
        return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        typeof IntersectionObserver !== "function") {
        elements.forEach(element => element.classList.add("is-revealed"));
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    elements.forEach((element, index) => {
        if (element.classList.contains("about-highlight-card")) {
            element.style.setProperty("--reveal-delay", `${index * 100}ms`);
        }
        observer.observe(element);
    });
}

document.addEventListener("DOMContentLoaded", function () {
    if (window.lucide) {
        window.lucide.createIcons();
    }

    const yearElement = document.getElementById("year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", function () {
            navigation.classList.toggle("show");
            const isOpen = navigation.classList.contains("show");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.innerHTML = isOpen
                ? '<i data-lucide="x"></i>'
                : '<i data-lucide="menu"></i>';

            if (window.lucide) {
                window.lucide.createIcons();
            }
        });
    }

    renderCatalogue();
    renderHomepageMissingProducts();
    renderProductDetails();
    initializeProductDetailReveal();
    initializeProductSpotlight();
    initializeSoftwareFeatureReveal();
    initializeBrandShowcase();
    initializeAboutReveal();
    bindProductEnquiryLinks();
    initializeContactForm();

    const productMarquee = document.querySelector("[data-product-marquee]");
    const productTrack = productMarquee && productMarquee.querySelector(".product-track");
    const productGroup = productTrack && productTrack.querySelector(".product-track-group");
    if (productGroup) {
        const duplicateGroup = productGroup.cloneNode(true);
        duplicateGroup.setAttribute("aria-hidden", "true");
        duplicateGroup.querySelectorAll("a, button, input, select, textarea, [tabindex]").forEach(element => {
            element.setAttribute("tabindex", "-1");
        });
        productTrack.append(duplicateGroup);
        productMarquee.classList.add("is-marquee");
        bindProductEnquiryLinks(duplicateGroup);

        const marqueeAnimation = productTrack.getAnimations()[0];
        if (marqueeAnimation && marqueeAnimation.effect) {
            let activePointer = null;
            let suppressClickUntil = 0;

            productMarquee.addEventListener("dragstart", function (event) {
                event.preventDefault();
            });

            productMarquee.addEventListener("pointerdown", function (event) {
                if (activePointer || !event.isPrimary || (event.pointerType !== "touch" && !window.matchMedia("(max-width: 700px)").matches) || (event.pointerType === "mouse" && event.button !== 0)) {
                    return;
                }

                const animationDuration = marqueeAnimation.effect.getTiming().duration;
                const loopWidth = productTrack.scrollWidth / 2;
                if (typeof animationDuration !== "number" || animationDuration <= 0 || loopWidth <= 0) {
                    return;
                }

                const currentTime = Number(marqueeAnimation.currentTime) || 0;
                activePointer = {
                    id: event.pointerId,
                    startX: event.clientX,
                    startTime: currentTime,
                    duration: animationDuration,
                    loopWidth: loopWidth,
                    moved: false
                };
                marqueeAnimation.pause();
            });

            window.addEventListener("pointermove", function (event) {
                if (!activePointer || event.pointerId !== activePointer.id) {
                    return;
                }

                const delta = event.clientX - activePointer.startX;
                if (!activePointer.moved && Math.abs(delta) < 6) {
                    return;
                }

                if (!activePointer.moved) {
                    activePointer.moved = true;
                    productMarquee.classList.add("is-dragging");
                }

                const startProgress = ((activePointer.startTime % activePointer.duration) + activePointer.duration) % activePointer.duration / activePointer.duration;
                const position = -startProgress * activePointer.loopWidth + delta;
                const wrappedDistance = ((-position % activePointer.loopWidth) + activePointer.loopWidth) % activePointer.loopWidth;
                marqueeAnimation.currentTime = wrappedDistance / activePointer.loopWidth * activePointer.duration;
            });

            function finishMarqueeDrag(event) {
                if (!activePointer || event.pointerId !== activePointer.id) {
                    return;
                }

                if (activePointer.moved) {
                    suppressClickUntil = Date.now() + 400;
                    productMarquee.classList.remove("is-dragging");
                }

                activePointer = null;
                marqueeAnimation.play();
            }

            window.addEventListener("pointerup", finishMarqueeDrag);
            window.addEventListener("pointercancel", finishMarqueeDrag);
            productMarquee.addEventListener("click", function (event) {
                if (Date.now() < suppressClickUntil && event.target instanceof Element && event.target.closest("a")) {
                    event.preventDefault();
                    event.stopPropagation();
                }
            }, true);
        }
    }

    const searchInput = document.getElementById("productSearch");
    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const searchValue = this.value.toLowerCase().trim();
            document.querySelectorAll(".product-card").forEach(card => {
                card.style.display = card.dataset.name.includes(searchValue) ? "" : "none";
            });
        });
    }

    if (window.lucide) {
        window.lucide.createIcons();
    }
});
