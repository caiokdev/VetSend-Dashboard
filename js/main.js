document.addEventListener('DOMContentLoaded', () => {

    /* --- SPA VIEW NAVIGATION --- */
    const navItems = document.querySelectorAll('.nav-menu .nav-item');
    const views = document.querySelectorAll('.view');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const targetId = item.getAttribute('data-target');
            
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');

            views.forEach(v => v.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');
        });
    });

    /* --- TOGGLE LOGIC --- */
    const toggle = document.getElementById('campaignToggle');
    const statusLabel = document.getElementById('statusLabel');
    const statusDot = document.querySelector('.status-dot');

    if(toggle) {
        toggle.addEventListener('change', (e) => {
            if (e.target.checked) {
                statusLabel.textContent = 'LIGADO';
                statusLabel.style.color = 'var(--green)';
                statusDot.classList.remove('inactive');
            } else {
                statusLabel.textContent = 'PAUSADO';
                statusLabel.style.color = 'var(--text-muted)';
                statusDot.classList.add('inactive');
            }
        });
    }

    /* --- TEXTAREA VARIABLES & MOCKUP SYNC --- */
    const textarea = document.getElementById('messageTemplate');
    const tagButtons = document.querySelectorAll('.variable-tag');
    const charCount = document.getElementById('charCount');
    const mockupText = document.getElementById('mockupText');

    if (textarea) {
        updateCharCount();
        syncMockup();

        textarea.addEventListener('input', () => {
            updateCharCount();
            syncMockup();
        });

        tagButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const tagValue = btn.getAttribute('data-tag');
                insertAtCursor(textarea, tagValue);
                updateCharCount();
                syncMockup();
            });
        });
    }

    function updateCharCount() {
        const textLength = textarea.value.length;
        charCount.textContent = `${textLength}/1000 MAX`;
        charCount.style.color = textLength >= 1000 ? 'var(--red)' : textLength > 900 ? 'var(--yellow)' : 'var(--text-muted)';
    }

    function syncMockup() {
        let text = textarea.value;
        text = text.replace(/{nome_do_tutor}/g, '<strong>João</strong>');
        text = text.replace(/{nome_do_pet}/g, '<strong>Rex</strong>');
        text = text.replace(/{data_da_vacina}/g, '<strong>15/10/2023</strong>');
        text = text.replace(/\n/g, '<br>');
        mockupText.innerHTML = text || '<i>Sua mensagem aparecerá aqui...</i>';
    }

    function insertAtCursor(myField, myValue) {
        if (myField.selectionStart || myField.selectionStart == '0') {
            let startPos = myField.selectionStart;
            let endPos = myField.selectionEnd;
            myField.value = myField.value.substring(0, startPos) + myValue + myField.value.substring(endPos);
            myField.selectionStart = startPos + myValue.length;
            myField.selectionEnd = startPos + myValue.length;
            myField.focus();
        } else {
            myField.value += myValue;
            myField.focus();
        }
    }

    /* --- MEDIA ATTACHMENT UPLOAD --- */
    const uploadBtn = document.getElementById('uploadBtn');
    const fileInput = document.getElementById('fileInput');
    const mediaPreview = document.getElementById('mediaPreview');
    const previewImg = document.getElementById('previewImg');
    const previewName = document.getElementById('previewName');
    const removeMediaBtn = document.getElementById('removeMediaBtn');
    const mockupImageContainer = document.getElementById('mockupImageContainer');
    const mockupImg = document.getElementById('mockupImg');

    if(uploadBtn) {
        uploadBtn.addEventListener('click', () => fileInput.click());

        fileInput.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                const file = this.files[0];
                const reader = new FileReader();
                reader.onload = function(e) {
                    previewImg.src = e.target.result;
                    previewName.textContent = file.name;
                    mediaPreview.classList.remove('hidden');
                    mockupImg.src = e.target.result;
                    mockupImageContainer.classList.remove('hidden');
                }
                reader.readAsDataURL(file);
            }
        });

        removeMediaBtn.addEventListener('click', () => {
            fileInput.value = '';
            mediaPreview.classList.add('hidden');
            mockupImageContainer.classList.add('hidden');
            mockupImg.src = '';
        });
    }

    /* --- CLIENT LIST - BULK ACTIONS --- */
    const selectAllCheckbox = document.getElementById('selectAllCheckbox');
    const rowCheckboxes = document.querySelectorAll('.row-checkbox');
    const bulkActionBar = document.getElementById('bulkActionBar');
    const numberSelected = document.querySelector('.number-selected');
    const cancelSelectionBtn = document.getElementById('cancelSelectionBtn');
    const deleteSelectedBtn = document.getElementById('deleteSelectedBtn');

    if (selectAllCheckbox) {
        function updateBulkActions() {
            const checkedBoxes = document.querySelectorAll('.row-checkbox:checked');
            const count = checkedBoxes.length;
            
            rowCheckboxes.forEach(cb => {
                if(cb.checked) {
                    cb.closest('tr').classList.add('selected');
                } else {
                    cb.closest('tr').classList.remove('selected');
                }
            });

            if (count > 0) {
                numberSelected.textContent = count;
                bulkActionBar.classList.remove('hidden');
            } else {
                bulkActionBar.classList.add('hidden');
            }
            
            selectAllCheckbox.checked = (count === rowCheckboxes.length && count > 0);
        }

        selectAllCheckbox.addEventListener('change', (e) => {
            rowCheckboxes.forEach(cb => {
                cb.checked = e.target.checked;
            });
            updateBulkActions();
        });

        rowCheckboxes.forEach(cb => {
            cb.addEventListener('change', updateBulkActions);
        });

        cancelSelectionBtn.addEventListener('click', () => {
            selectAllCheckbox.checked = false;
            rowCheckboxes.forEach(cb => cb.checked = false);
            updateBulkActions();
        });

        deleteSelectedBtn.addEventListener('click', () => {
            const checkedBoxes = document.querySelectorAll('.row-checkbox:checked');
            checkedBoxes.forEach(cb => cb.closest('tr').remove());
            updateBulkActions();
            showToast(`${checkedBoxes.length} cliente(s) excluído(s).`);
        });

        const deleteRowBtns = document.querySelectorAll('.delete-row');
        deleteRowBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                this.closest('tr').remove();
                showToast('Cliente removido da base.');
            });
        });
    }

    /* --- TOAST SIMULATION BUTTONS --- */
    function showToast(msg) {
        const toast = document.getElementById('toast');
        document.getElementById('toastMsg').textContent = msg;
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 3500);
    }

    document.getElementById('saveTemplateBtn')?.addEventListener('click', () => showToast('Template enviado para a Meta! Status: Em Análise.'));
    document.getElementById('addSingleClientBtn')?.addEventListener('click', () => showToast('Modal para cadastro manual aberto.'));
    document.getElementById('bulkImportBtn')?.addEventListener('click', () => showToast('Aguardando planilha (.CSV / .XLSX)...'));

});
