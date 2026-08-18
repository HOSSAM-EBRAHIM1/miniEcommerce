let modal = document.getElementById("modal");

const productsContainer = document.getElementById("row");

let filtersBtn = document.getElementById("filtersBtn");

let minInput = document.getElementById("minPrice");

let maxInput = document.getElementById("maxPrice");

let categoryFilter = document.getElementById("CategoryFilter");

let searchInput = document.getElementById("searchInput");

// NEW
let sortFilter = document.getElementById("sortFilter");


// =================== Data ===================

let products = [];

let cart = [];

let currentPage = 1;

let productsPerPage = 5;

let filteredProducts = [];


// =================== Fetch Products ===================


async function GetProduct() {

    try {

        let response = await fetch(
            "https://fakestoreapi.com/products"
        );

        let allData = await response.json();

        products = allData;

        filteredProducts = [...products];

        DisplayCategory();

        DisplaySort();

        DisplayData(filteredProducts);

        DisplayPagination(filteredProducts);

    } catch (error) {

        console.log(error);

    }
}

GetProduct();


// =================== Display Products ===================

function DisplayData(arr) {

    productsContainer.innerHTML = "";

    let start =
        (currentPage - 1) * productsPerPage;

    let end =
        start + productsPerPage;

    let pageProducts =
        arr.slice(start, end);


    pageProducts.forEach((product) => {

        productsContainer.innerHTML += `

        <div class="card">

            <img src="${product.image}" alt="${product.title}">

            <h3>
                ${product.title.slice(0, 30)}
            </h3>

            <p>
                $${product.price}
            </p>

            <p>
                ⭐ ${product.rating.rate}
            </p>

            <button
                class="details-btn"
                data-id="${product.id}"
            >
                View Details
            </button>

            <button
                class="cart-btn"
                data-id="${product.id}"
            >
                Add To Cart
            </button>

        </div>

        `;

    });

}


// =================== Pagination ===================

function DisplayPagination(arr) {

    let pagination =
        document.getElementById("pagination");

    pagination.innerHTML = "";

    let totalPages =
        Math.ceil(
            arr.length / productsPerPage
        );


    for (let i = 1; i <= totalPages; i++) {

        pagination.innerHTML += `

        <button
            class="page-btn"
            data-page="${i}"
        >
            ${i}
        </button>

        `;
    }

}


let pagination =
    document.getElementById("pagination");


pagination.addEventListener("click", (e) => {

    if (
        e.target.classList.contains("page-btn")
    ) {

        currentPage =
            Number(e.target.dataset.page);

        DisplayData(filteredProducts);
    }

});


// =================== Details + Add Cart ===================

productsContainer.addEventListener(
    "click",
    (e) => {


        // ===== View Details =====

        if (
            e.target.classList.contains("details-btn")
        ) {

            let id =
                e.target.dataset.id;

            let product =
                products.find(
                    (item) => item.id == id
                );


            modal.innerHTML = `

            <div class="modal-content">

                <img src="${product.image}">

                <h2>
                    ${product.title}
                </h2>

                <p>
                    ${product.description.slice(0, 100)}
                </p>

                <h3>
                    $${product.price}
                </h3>

                <p>
                    Category:
                    ${product.category}
                </p>

                <p>
                    ⭐ ${product.rating.rate}
                </p>

                <button class="close-btn">
                    Close
                </button>

            </div>

            `;

            modal.style.display = "flex";
        }



        // ===== Add Cart =====

        if (
            e.target.classList.contains("cart-btn")
        ) {

            let id =
                e.target.dataset.id;

            let product =
                products.find(
                    (item) => item.id == id
                );


            let exist =
                cart.find(
                    (item) => item.id == id
                );


            if (!exist) {

                cart.push(product);

            }


            DisplayCart();
        }

    }
);


// =================== Display Cart ===================

function DisplayCart() {

    let cartContainer =
        document.getElementById(
            "shopping-cart"
        );

    let totalQty =
        document.getElementById(
            "totalQty"
        );

    let totalPrice =
        document.getElementById(
            "totalPrice"
        );


    cartContainer.innerHTML = "";

    let qty =
        cart.length;

    let price = 0;


    cart.forEach((product) => {

        price += product.price;


        cartContainer.innerHTML += `

        <div class="cart-item">

            <div>

                <img src="${product.image}">

                <h3>
                    ${product.title.slice(0, 10)}
                </h3>

                <p>
                    $${product.price}
                </p>

                <p>
                    ${product.category}
                </p>

            </div>


            <button
                class="delete-btn"
                data-id="${product.id}"
            >
                Delete
            </button>

        </div>

        `;

    });


    totalQty.innerHTML = qty;

    totalPrice.innerHTML =
        `$${price.toFixed(2)}`;

}


// =================== Delete Cart ===================

let cartContainer =
    document.getElementById(
        "shopping-cart"
    );


cartContainer.addEventListener(
    "click",
    (e) => {

        if (
            e.target.classList.contains(
                "delete-btn"
            )
        ) {

            let id =
                e.target.dataset.id;


            cart =
                cart.filter(
                    (item) => item.id != id
                );


            DisplayCart();

        }

    }
);


// =================== Close Modal ===================

modal.addEventListener(
    "click",
    (e) => {

        if (
            e.target.classList.contains(
                "close-btn"
            )
        ) {

            modal.style.display = "none";

        }

    }
);


// =================== Apply Filters ===================

function ApplyFilters() {

    let title =
        searchInput.value
            .toLowerCase()
            .trim();


    let minPrice =
        Number(minInput.value) || 0;


    let maxPrice =
        Number(maxInput.value) || Infinity;


    let category =
        categoryFilter.value;


    filteredProducts =
        products.filter((product) => {

            let searchMatch =
                product.title
                    .toLowerCase()
                    .includes(title);


            let priceMatch =
                product.price >= minPrice &&
                product.price <= maxPrice;


            let categoryMatch =
                category === "all" ||
                product.category === category;


            return (
                searchMatch &&
                priceMatch &&
                categoryMatch
            );

        });


    // APPLY SORT
    ApplySort();


    currentPage = 1;


    DisplayData(filteredProducts);

    DisplayPagination(filteredProducts);

}


// =================== Sort Products ===================

function ApplySort() {

    let sortValue =
        sortFilter.value;


    if (sortValue === "price-asc") {

        filteredProducts.sort(
            (a, b) =>
                a.price - b.price
        );

    }


    else if (sortValue === "price-desc") {

        filteredProducts.sort(
            (a, b) =>
                b.price - a.price
        );

    }


    else if (sortValue === "rating-desc") {

        filteredProducts.sort(
            (a, b) =>
                b.rating.rate -
                a.rating.rate
        );

    }


    else if (sortValue === "name-asc") {

        filteredProducts.sort(
            (a, b) =>
                a.title.localeCompare(
                    b.title
                )
        );

    }


    else if (sortValue === "name-desc") {

        filteredProducts.sort(
            (a, b) =>
                b.title.localeCompare(
                    a.title
                )
        );

    }

}


// =================== Search ===================

searchInput.addEventListener(
    "input",
    () => {

        ApplyFilters();

    }
);


// =================== Filter Button ===================

filtersBtn.addEventListener(
    "click",
    () => {

        ApplyFilters();

    }
);


// =================== Category Change ===================

categoryFilter.addEventListener(
    "change",
    () => {

        ApplyFilters();

    }
);


// =================== Sort Change ===================

sortFilter.addEventListener(
    "change",
    () => {

        ApplyFilters();

    }
);


// =================== Display Category ===================

function DisplayCategory() {

    categoryFilter.innerHTML = `

        <option value="all">
            All Categories
        </option>

    `;


    let categories =
        products.map(
            (product) =>
                product.category
        );


    let uniqueCategories =
        [...new Set(categories)];


    uniqueCategories.forEach(
        (category) => {

            categoryFilter.innerHTML += `

                <option value="${category}">
                    ${category}
                </option>

            `;

        }
    );

}


// =================== Display Sort ===================

function DisplaySort() {

    sortFilter.innerHTML = `

        <option value="default">
            Sort By
        </option>

        <option value="price-asc">
            Sort by Price ↑
        </option>

        <option value="price-desc">
            Sort by Price ↓
        </option>

        <option value="rating-desc">
            Sort by Rating⭐
        </option>

        <option value="name-asc">
            Name A → Z
        </option>

        <option value="name-desc">
            Name Z → A
        </option>

    `;

}