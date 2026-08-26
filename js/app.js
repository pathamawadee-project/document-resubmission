const tableConfigs = {
    task: {
        tableId: "todayTaskTable",
        searchFieldId: "taskSearchField",
        searchInputId: "taskSearch",
        columns: {
            registerDate: 0,
            customerNo: 1,
            customerName: 2,
            status: 3,
            owner: 4,
            requestCount: 5,
            caseAging: 6,
            lastUpdate: 7
        }
    },

    case: {
        tableId: "caseTable",
        searchFieldId: "searchField",
        searchInputId: "caseSearch",
        columns: {
            registerDate: 0,
            customerNo: 1,
            customerName: 2,
            status: 3,
            owner: 4,
            requestCount: 5,
            caseAging: 6,
            lastUpdate: 7
        }
    }
};

const sortState = {
    task: {},
    case: {}
};

function updateSearchPlaceholder() {
    const searchField = document.getElementById("searchField");
    const searchInput = document.getElementById("caseSearch");

    if (!searchField || !searchInput) {
        return;
    }

    const field = searchField.value;

    if (!field) {
        searchInput.value = "";
        searchInput.placeholder = "Select field first...";
        searchInput.disabled = true;
        filterCases();
        return;
    }

    searchInput.disabled = false;

    const selectedText =
        searchField.options[searchField.selectedIndex]?.text.trim();

    searchInput.placeholder = `Search ${selectedText}...`;

    filterCases();
}

function changeSearchField(type = "case") {
    const config = tableConfigs[type];

    if (!config) {
        return;
    }

    const searchField = document.getElementById(config.searchFieldId);
    const searchInput = document.getElementById(config.searchInputId);

    if (!searchField || !searchInput) {
        return;
    }

    const field = searchField.value;

    if (!field) {
        searchInput.value = "";
        searchInput.placeholder = "Select field first...";
        searchInput.disabled = true;
        filterTable(type);
        return;
    }

    searchInput.disabled = false;

    const selectedText =
        searchField.options[searchField.selectedIndex]?.text.trim();

    searchInput.placeholder = `Search ${selectedText}...`;

    filterTable(type);
}

function filterCases() {
    filterTable("case");
}

function filterTable(type = "case") {
    const config = tableConfigs[type];

    if (!config) {
        return;
    }

    const table = document.getElementById(config.tableId);
    const searchField = document.getElementById(config.searchFieldId);
    const searchInput = document.getElementById(config.searchInputId);

    if (!table || !searchField || !searchInput) {
        return;
    }

    const field = searchField.value;

    if (!field) {
        showAllRows(table);
        updateNoResult(table);
        return;
    }

    const columnIndex = config.columns[field];

    if (columnIndex === undefined) {
        return;
    }

    const keyword = normalizeText(searchInput.value);
    const rows = table.querySelectorAll("tbody tr");

    rows.forEach((row) => {
        let value = "";

        const dataValue = getRowDataValue(row, field);

        if (dataValue !== null && dataValue !== undefined) {
            value = normalizeText(dataValue);
        } else {
            const cell = row.cells[columnIndex];
            value = normalizeText(cell?.textContent || "");
        }

        const matched =
            keyword === "" ||
            value.includes(keyword);

        row.style.display = matched ? "" : "none";
    });

    updateNoResult(table);
}

function getRowDataValue(row, field) {
    const map = {
        customerNo: "customerNo",
        customerName: "customerName",
        status: "status",
        owner: "owner",
        registerDate: "registerDate",
        requestCount: "requestCount",
        caseAging: "caseAging",
        lastUpdate: "lastUpdate"
    };

    const key = map[field];

    if (!key) {
        return null;
    }

    if (row.dataset[key] !== undefined) {
        return row.dataset[key];
    }

    return null;
}

function clearFilters(type = "case") {
    const config = tableConfigs[type];

    if (!config) {
        return;
    }

    const searchField = document.getElementById(config.searchFieldId);
    const searchInput = document.getElementById(config.searchInputId);
    const table = document.getElementById(config.tableId);

    if (searchField) {
        const hasEmptyOption =
            Array.from(searchField.options)
                .some((option) => option.value === "");

        if (hasEmptyOption) {
            searchField.value = "";
        } else {
            searchField.value = "customerNo";
        }
    }

    if (searchInput) {
        searchInput.value = "";

        if (searchField && searchField.value === "") {
            searchInput.placeholder = "Select field first...";
            searchInput.disabled = true;
        } else {
            searchInput.placeholder = "Search Customer No...";
            searchInput.disabled = false;
        }
    }

    if (table) {
        showAllRows(table);
        updateNoResult(table);
    }
}

function sortTable(typeOrField, maybeField) {
    let type;
    let field;

    if (maybeField !== undefined) {
        type = typeOrField;
        field = maybeField;
    } else {
        type = "case";
        field = typeOrField;
    }

    const config = tableConfigs[type];

    if (!config) {
        return;
    }

    const table = document.getElementById(config.tableId);
    const columnIndex = config.columns[field];

    if (!table || columnIndex === undefined) {
        return;
    }

    const tbody = table.querySelector("tbody");

    if (!tbody) {
        return;
    }

    if (!sortState[type]) {
        sortState[type] = {};
    }

    const currentDirection =
        sortState[type][field] || "none";

    const nextDirection =
        currentDirection === "asc" ? "desc" : "asc";

    sortState[type][field] = nextDirection;

    const rows =
        Array.from(tbody.querySelectorAll("tr"));

    rows.sort((rowA, rowB) => {
        const a = getSortableValue(rowA, field, columnIndex);
        const b = getSortableValue(rowB, field, columnIndex);

        let result = 0;

        if (
            field === "requestCount" ||
            field === "caseAging"
        ) {
            result = compareNumber(a, b);
        } else if (
            field === "registerDate" ||
            field === "lastUpdate"
        ) {
            result = compareDate(a, b);
        } else {
            result = String(a).localeCompare(
                String(b),
                "th",
                {
                    numeric: true,
                    sensitivity: "base"
                }
            );
        }

        return nextDirection === "asc"
            ? result
            : -result;
    });

    rows.forEach((row) => {
        tbody.appendChild(row);
    });

    updateSortIcons(
        type,
        field,
        nextDirection
    );
}

function getSortableValue(row, field, columnIndex) {
    const dataValue = getRowDataValue(row, field);

    if (dataValue !== null && dataValue !== undefined) {
        return dataValue;
    }

    return (
        row.cells[columnIndex]?.textContent.trim() || ""
    );
}

function updateSortIcons(type, activeField, direction) {
    const fields = [
        "registerDate",
        "requestCount",
        "caseAging",
        "lastUpdate"
    ];

    fields.forEach((field) => {
        const newIcon =
            document.getElementById(
                `${type}-sort-${field}`
            );

        const oldIcon =
            document.getElementById(
                `sort-${field}`
            );

        const icons = [
            newIcon,
            oldIcon
        ];

        icons.forEach((icon) => {
            if (!icon) {
                return;
            }

            if (field !== activeField) {
                icon.textContent = "↕";
            } else {
                icon.textContent =
                    direction === "asc"
                        ? "↑"
                        : "↓";
            }
        });
    });
}

function normalizeText(value) {
    return String(value ?? "")
        .trim()
        .toLocaleLowerCase("th-TH");
}

function compareNumber(a, b) {
    const numberA =
        Number(
            String(a)
                .replace(/,/g, "")
                .trim()
        ) || 0;

    const numberB =
        Number(
            String(b)
                .replace(/,/g, "")
                .trim()
        ) || 0;

    return numberA - numberB;
}

function compareDate(a, b) {
    const dateA = parseThaiDate(a);
    const dateB = parseThaiDate(b);

    if (dateA === null || dateB === null) {
        return String(a).localeCompare(
            String(b),
            "th",
            {
                numeric: true,
                sensitivity: "base"
            }
        );
    }

    return dateA - dateB;
}

function parseThaiDate(value) {
    const text =
        String(value ?? "").trim();

    const match =
        text.match(
            /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?$/
        );

    if (!match) {
        return null;
    }

    const day = Number(match[1]);
    const month = Number(match[2]) - 1;
    let year = Number(match[3]);
    const hour = Number(match[4] || 0);
    const minute = Number(match[5] || 0);

    if (year >= 2400) {
        year -= 543;
    }

    const timestamp =
        new Date(
            year,
            month,
            day,
            hour,
            minute,
            0,
            0
        ).getTime();

    if (Number.isNaN(timestamp)) {
        return null;
    }

    return timestamp;
}

function showAllRows(table) {
    table
        .querySelectorAll("tbody tr")
        .forEach((row) => {
            row.style.display = "";
        });
}

function updateNoResult(table) {
    const noResult =
        document.getElementById("noResult");

    if (!noResult) {
        return;
    }

    if (table.id !== "caseTable") {
        return;
    }

    const rows =
        Array.from(
            table.querySelectorAll("tbody tr")
        );

    const visibleRows =
        rows.filter(
            (row) =>
                row.style.display !== "none"
        );

    noResult.style.display =
        visibleRows.length === 0
            ? "block"
            : "none";
}

document.addEventListener(
    "DOMContentLoaded",
    () => {
        const oldSearchField =
            document.getElementById("searchField");

        const oldSearchInput =
            document.getElementById("caseSearch");

        if (oldSearchField && oldSearchInput) {
            const hasEmptyOption =
                Array.from(oldSearchField.options)
                    .some(
                        (option) =>
                            option.value === ""
                    );

            if (hasEmptyOption) {
                if (!oldSearchField.value) {
                    oldSearchInput.disabled = true;
                    oldSearchInput.placeholder =
                        "Select field first...";
                }
            } else {
                changeSearchField("case");
            }
        }

        if (
            document.getElementById(
                "todayTaskTable"
            )
        ) {
            changeSearchField("task");
        }

        const caseTable =
            document.getElementById("caseTable");

        if (caseTable) {
            updateNoResult(caseTable);
        }
    }
);
