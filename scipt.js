
function updateCounts() {
    const allCards = document.querySelectorAll('#allCard > div');
    const totalCount = allCards.length;
    
    let interviewCount = 0;
    let rejectedCount = 0;

    allCards.forEach(card => {
        const status = card.getAttribute('data-status');
        if (status === 'interview') interviewCount++;
        else if (status === 'rejected') rejectedCount++;
    });

    document.getElementById('total').innerText = totalCount;
    document.getElementById('interviewCount').innerText = interviewCount;
    document.getElementById('rejectedCount').innerText = rejectedCount;
}


document.getElementById('allCard').addEventListener('click', function(e) {
    const card = e.target.closest('.bg-white');
    if (!card) return;

    const statusBadge = card.querySelector('.status-badge');


    if (e.target.classList.contains('interview-btn')) {
        card.setAttribute('data-status', 'interview');
        statusBadge.innerText = 'INTERVIEW';
        statusBadge.className = 'status-badge inline-block text-xs bg-green-100 text-green-600 px-2 py-1 rounded mt-3';
    } 

    else if (e.target.classList.contains('rejected-btn')) {
        card.setAttribute('data-status', 'rejected');
        statusBadge.innerText = 'REJECTED';
        statusBadge.className = 'status-badge inline-block text-xs bg-red-100 text-red-600 px-2 py-1 rounded mt-3';
    }

    else if (e.target.classList.contains('fa-trash-can')) {
        card.remove();
    }

    updateCounts();
});

function toggleStyle(btnId) {
    const buttons = ['all-filter-btn', 'interview-filter-btn', 'rejected-filter-btn'];
    const filterType = btnId.split('-')[0]; // 'all', 'interview' or 'rejected'

    buttons.forEach(id => {
        const btn = document.getElementById(id);
        if (id === btnId) {
            btn.classList.add('bg-[#2563EB]', 'text-white');
            btn.classList.remove('bg-gray-200', 'text-gray-700');
        } else {
            btn.classList.remove('bg-[#2563EB]', 'text-white');
            btn.classList.add('bg-gray-200', 'text-gray-700');
        }
    });


    const allCards = document.querySelectorAll('#allCard > div');
    allCards.forEach(card => {
        const cardStatus = card.getAttribute('data-status');
        if (filterType === 'all' || cardStatus === filterType) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

updateCounts();