const userForm = document.querySelector(`form`);
const userInputTopic = document.querySelector('#topic');

// Event handler for userForm, add topics and dates to local storage and display them in UI
function submitForm(e) {
  e.preventDefault();
  const selectedUserId = userSelect.value;
  if (!selectedUserId) return;

  const topic = userInputTopic.value.trim();
  if (!topic) return;

  const date = userInputDate.value;
  const userNewData = calcRevisionDates(topic, date);
  addData(selectedUserId, userNewData);
  const updatedUserData = getData(selectedUserId);
  displayAgenda(updatedUserData);
  userForm.reset();
  userInputDate.value = formatToDateString();
}

userForm.addEventListener('submit', submitForm);
