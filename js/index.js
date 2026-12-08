var contactnameInput = document.getElementById("fullName");
var contactPhoneInput = document.getElementById("phoneNumber");
var contactemailInput = document.getElementById("emailAddress");
var contactaddressInput = document.getElementById("address");
var contactGroupInput = document.getElementById("group");
var contactNotesInput = document.getElementById("notes");
var contactFavoriteInput = document.getElementById("isFavorite");
var contactEmergencyInput = document.getElementById("isEmergency");
var searchInput = document.getElementById("searchInput");
var addBtn = document.getElementById("saveContactBtn");
var updateBtn = document.getElementById("updateContactBtn");
var addContactBtn = document.getElementById("addContactBtn");
var modalTitle = document.getElementById("addContactModalLabel");
var contactModal = new bootstrap.Modal(
  document.getElementById("addContactModal"),
);

var contactList = [];
if (localStorage.getItem("contactList") !== null) {
  contactList = JSON.parse(localStorage.getItem("contactList"));
  displayData(contactList);
  displayFavorites();
  displayEmergency();
  updateCounters();
}

var allRegex = {
  regexName: /^[A-Za-z ]{3,}$/,
  regexPhone: /^01[0-9]{9}$/,
  regexEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};

function getInitials(name) {
  return name;
}

function addContact() {
  if (
    isContactInputValid(
      allRegex.regexName,
      contactnameInput,
      "Name must be letters only, at least 3 characters",
    ) &&
    isContactInputValid(
      allRegex.regexPhone,
      contactPhoneInput,
      "Phone must be 11 digits and start with 01",
    ) &&
    isEmailInputValid()
  ) {
    var contact = {
      name: contactnameInput.value,
      initials: getInitials(contactnameInput.value),
      phone: contactPhoneInput.value,
      email: contactemailInput.value,
      address: contactaddressInput.value,
      group: contactGroupInput.value,
      notes: contactNotesInput.value,
      favorite: contactFavoriteInput.checked,
      emergency: contactEmergencyInput.checked,
    };
    contactList.push(contact);
    localStorage.setItem("contactList", JSON.stringify(contactList));
    contactModal.hide();
    displayData(contactList);
    displayFavorites();
    displayEmergency();
    updateCounters();
    resetToAllInputs();

    Swal.fire({
      title: "Good job!",
      text: "You clicked the button!",
      timer: 1000,
      timerProgressBar: true,
      showCloseButton: true,
      showConfirmButton: false,
      icon: "success",
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong!",
    });
  }
}

function resetToAllInputs() {
  contactnameInput.value = "";
  contactPhoneInput.value = "";
  contactemailInput.value = "";
  contactaddressInput.value = "";
  contactGroupInput.value = "";
  contactNotesInput.value = "";
  contactFavoriteInput.checked = false;
  contactEmergencyInput.checked = false;
  contactnameInput.classList.remove("is-valid");
  contactnameInput.classList.remove("is-invalid");
  contactPhoneInput.classList.remove("is-valid");
  contactPhoneInput.classList.remove("is-invalid");
  contactemailInput.classList.remove("is-valid");
  contactemailInput.classList.remove("is-invalid");
  contactnameInput.nextElementSibling.innerText = "";
  contactPhoneInput.nextElementSibling.innerText = "";
  contactemailInput.nextElementSibling.innerText = "";
  contactnameInput.nextElementSibling.classList.replace("d-block", "d-none");
  contactPhoneInput.nextElementSibling.classList.replace("d-block", "d-none");
  contactemailInput.nextElementSibling.classList.replace("d-block", "d-none");

  modalTitle.innerText = "Add New Contact";
  updateBtn.classList.add("d-none");
  addBtn.classList.remove("d-none");
}

function displayData(contacts) {
  if (contacts.length === 0) {
    document.getElementById("rowData").innerHTML = `

    <div class="col-12 text-center py-5">
        <div class="mb-4">
          <i class="fas fa-address-book text-muted" style="font-size: 5rem;"></i>
        </div>
        <h2 class="h4 text-muted mb-3">No Contacts Found</h2>
        <p class="text-secondary">Click 'Add Contact' to get started</p>
      </div>

    `;

    return;
  }
  var cartona = "";
  for (var i = 0; i < contacts.length; i++) {
    var realIndex =
      contacts.length < contactList.length ? contacts[i].oldIndex : i;

    var avatarClass = "contact-avatar";
    if (realIndex % 2 === 0) {
      avatarClass += " bg-primary";
    } else {
      avatarClass += " bg-danger";
    }
    if (contacts[i].favorite) {
      avatarClass += " favorite";
    }
    if (contacts[i].emergency) {
      avatarClass += " emergency";
    }

    var details = `
      <div class="contact-detail phone">
        <i class="fas fa-phone"></i>
        <span>${contacts[i].phone}</span>
      </div>
    `;
    if (contacts[i].email !== "") {
      details += `
      <div class="contact-detail email">
        <i class="fas fa-envelope"></i>
        <span>${contacts[i].email}</span>
      </div>
      `;
    }
    if (contacts[i].address !== "") {
      details += `
      <div class="contact-detail address">
        <i class="fas fa-map-marker-alt"></i>
        <span>${contacts[i].address}</span>
      </div>
      `;
    }

    var tags = "";
    if (contacts[i].group !== "") {
      tags += `<span class="tag ${contacts[i].group}" style="text-transform: capitalize">${contacts[i].group}</span>`;
    }
    if (contacts[i].emergency) {
      tags += `<span class="tag emergency"><i class="fas fa-heartbeat"></i> Emergency</span>`;
    }
    if (tags !== "") {
      tags = `<div class="contact-tags">${tags}</div>`;
    }

    var starClass = "contact-action favorite";
    var starIcon = "far fa-star";
    if (contacts[i].favorite) {
      starClass += " active";
      starIcon = "fas fa-star";
    }

    var heartClass = "contact-action emergency";
    var heartIcon = "far fa-heart";
    if (contacts[i].emergency) {
      heartClass += " active";
      heartIcon = "fas fa-heart";
    }

    cartona += `
           <div class="col-md-6">
            <div class="contact-card">
              <div class="contact-header">
                <div class="${avatarClass}">${contacts[i].initials}</div>
                <div class="contact-info">
                  <h4>${contacts[i].name}</h4>
                </div>
              </div>

              <div class="contact-details">${details}</div>

              ${tags}

              <div class="contact-actions">
                <a href="tel:${contacts[i].phone}" class="contact-action call" title="Call">
                  <i class="fas fa-phone"></i>
                </a>
                <a href="mailto:${contacts[i].email}" class="contact-action email" title="Email">
                  <i class="fas fa-envelope"></i>
                </a>
                <button onclick="toggleFavorite(${realIndex})" class="${starClass}" title="Favorite">
                  <i class="${starIcon}"></i>
                </button>
                <button onclick="toggleEmergency(${realIndex})" class="${heartClass}" title="Emergency">
                  <i class="${heartIcon}"></i>
                </button>
                <button onclick="setDataToInputs(${realIndex})" class="contact-action" title="Edit">
                  <i class="fas fa-edit"></i>
                </button>
                <button onclick="deleteContact(${realIndex})" class="contact-action delete" title="Delete">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
          </div>

        `;
  }

  document.getElementById("rowData").innerHTML = cartona;
}
function displayFavorites() {
  var cartona = "";
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].favorite) {
      cartona += `
        <div class="sidebar-contact-card">
          <div class="sidebar-contact-avatar" style="background: #3b82f6">${contactList[i].initials}</div>
          <div class="sidebar-contact-info">
            <h5>${contactList[i].name}</h5>
            <p>${contactList[i].phone}</p>
          </div>
          <a href="tel:${contactList[i].phone}" class="sidebar-call-btn favorites-call">
            <i class="fas fa-phone"></i>
          </a>
        </div>
      `;
    }
  }

  if (cartona == "") {
    cartona = '<p class="empty-state">No favorites yet</p>';
  }
  document.getElementById("favoritesList").innerHTML = cartona;
}

function displayEmergency() {
  var cartona = "";
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].emergency) {
      cartona += `
        <div class="sidebar-contact-card">
          <div class="sidebar-contact-avatar" style="background: #3b82f6">${contactList[i].initials}</div>
          <div class="sidebar-contact-info">
            <h5>${contactList[i].name}</h5>
            <p>${contactList[i].phone}</p>
          </div>
          <a href="tel:${contactList[i].phone}" class="sidebar-call-btn emergency-call">
            <i class="fas fa-phone"></i>
          </a>
        </div>
      `;
    }
  }

  if (cartona == "") {
    cartona = '<p class="empty-state">No emergency contacts</p>';
  }

  document.getElementById("emergencyList").innerHTML = cartona;
}

function updateCounters() {
  var fav = 0;
  var emg = 0;

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].favorite) {
      fav++;
    }
    if (contactList[i].emergency) {
      emg++;
    }
  }
  document.getElementById("totalContacts").innerText = contactList.length;
  document.getElementById("favoritesCount").innerText = fav;
  document.getElementById("emergencyCount").innerText = emg;
  document.getElementById("contactsCount").innerText = contactList.length;
}

function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete this contact? This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#C62222",
    cancelButtonColor: "#6B7280",
    confirmButtonText: "Yes, delete it!",
  }).then(function (result) {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      localStorage.setItem("contactList", JSON.stringify(contactList));
      displayData(contactList);
      displayFavorites();
      displayEmergency();
      updateCounters();

      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
}
function search() {
  var searchValue = searchInput.value;

  var filteredContacts = [];

  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name.toLowerCase().includes(searchValue.toLowerCase()) ||
      contactList[i].phone.toLowerCase().includes(searchValue.toLowerCase()) ||
      contactList[i].email.toLowerCase().includes(searchValue.toLowerCase())
    ) {
      contactList[i].oldIndex = i;

      filteredContacts.push(contactList[i]);
    }
  }

  displayData(filteredContacts);
}
var updatedIndex = 0;
function setDataToInputs(index) {
  resetToAllInputs();
  updatedIndex = index;
  contactnameInput.value = contactList[index].name;
  contactPhoneInput.value = contactList[index].phone;
  contactemailInput.value = contactList[index].email;
  contactaddressInput.value = contactList[index].address;
  contactGroupInput.value = contactList[index].group;
  contactNotesInput.value = contactList[index].notes;
  contactFavoriteInput.checked = contactList[index].favorite;
  contactEmergencyInput.checked = contactList[index].emergency;

  modalTitle.innerText = "Edit Contact";

  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");

  contactModal.show();
}

function updateContact() {
  if (
    isContactInputValid(
      allRegex.regexName,
      contactnameInput,
      "Name must be letters only, at least 3 characters",
    ) &&
    isContactInputValid(
      allRegex.regexPhone,
      contactPhoneInput,
      "Phone must be 11 digits and start with 01",
    ) &&
    isEmailInputValid()
  ) {
    contactList[updatedIndex].name = contactnameInput.value.trim();
    contactList[updatedIndex].initials = getInitials(contactnameInput.value);
    contactList[updatedIndex].phone = contactPhoneInput.value.trim();
    contactList[updatedIndex].email = contactemailInput.value.trim();
    contactList[updatedIndex].address = contactaddressInput.value.trim();
    contactList[updatedIndex].group = contactGroupInput.value;
    contactList[updatedIndex].notes = contactNotesInput.value.trim();
    contactList[updatedIndex].favorite = contactFavoriteInput.checked;
    contactList[updatedIndex].emergency = contactEmergencyInput.checked;

    updateBtn.classList.add("d-none");
    addBtn.classList.remove("d-none");
    modalTitle.innerText = "Add New Contact";

    contactModal.hide();
    localStorage.setItem("contactList", JSON.stringify(contactList));
    displayData(contactList);
    displayFavorites();
    displayEmergency();
    updateCounters();

    resetToAllInputs();

    Swal.fire({
      title: "Good job!",
      text: "Updated successfully!",
      timer: 1000,
      timerProgressBar: true,
      showCloseButton: true,
      showConfirmButton: false,
      icon: "success",
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong!",
    });
  }
}

function toggleFavorite(index) {
  if (contactList[index].favorite) {
    contactList[index].favorite = false;
  } else {
    contactList[index].favorite = true;
  }

  localStorage.setItem("contactList", JSON.stringify(contactList));
  displayData(contactList);
  displayFavorites();
  updateCounters();
}

function toggleEmergency(index) {
  if (contactList[index].emergency) {
    contactList[index].emergency = false;
  } else {
    contactList[index].emergency = true;
  }

  localStorage.setItem("contactList", JSON.stringify(contactList));
  displayData(contactList);
  displayEmergency();
  updateCounters();
}

function isContactInputValid(regex, contactInput, errorMessage) {
  if (regex.test(contactInput.value.trim())) {
    contactInput.classList.remove("is-invalid");
    contactInput.classList.add("is-valid");

    contactInput.nextElementSibling.innerText = "";
    contactInput.nextElementSibling.classList.replace("d-block", "d-none");

    return true;
  } else {
    contactInput.classList.add("is-invalid");
    contactInput.classList.remove("is-valid");
    contactInput.nextElementSibling.innerText = errorMessage;
    contactInput.nextElementSibling.classList.replace("d-none", "d-block");
    return false;
  }
}
function isEmailInputValid() {
  if (contactemailInput.value.trim() === "") {
    contactemailInput.classList.remove("is-invalid");
    contactemailInput.classList.remove("is-valid");
    contactemailInput.nextElementSibling.innerText = "";
    contactemailInput.nextElementSibling.classList.replace("d-block", "d-none");
    return true;
  }
  return isContactInputValid(
    allRegex.regexEmail,
    contactemailInput,
    "Enter a valid email",
  );
}
addContactBtn.addEventListener("click", function () {
  resetToAllInputs();
});

addBtn.addEventListener("click", function () {
  addContact();
});

updateBtn.addEventListener("click", function () {
  updateContact();
});

searchInput.addEventListener("input", function () {
  search();
});
displayData(contactList);
displayFavorites();
displayEmergency();
updateCounters();
