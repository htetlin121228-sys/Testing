
const list_container = document.getElementsByClassName('list-item')[0];
const input_target = document.getElementsByClassName('form-control')[0];

const clear_input = () => {
    input_target.value = '';
};

let itemcount = 1;
const createcard = (e) => {
    const input_value = e.target.value;

    const card = document.createElement('li');
    card.classList.add('Card_compent');

    const card_context = document.createElement('span');
    card_context.textContent = itemcount++ + '.'  +' ' + input_value;

    const remove_button = document.createElement('button');
    remove_button.className = ("btn btn-danger")
    remove_button.textContent = 'Remove';

    card.append(card_context , remove_button);
    list_container.append(card)


    clear_input()
};

input_target.addEventListener('change', createcard)