// Kalkulator Matriks - JavaScript Functions

// Global variables
let rows = 3;
let cols = 3;

// Create matrix input fields
function createMatrices() {
    rows = parseInt(document.getElementById('rows').value);
    cols = parseInt(document.getElementById('cols').value);
    
    if (rows < 1 || cols < 1 || rows > 10 || cols > 10) {
        alert('Ukuran matriks harus antara 1 dan 10');
        return;
    }
    
    createMatrixInput('matrixA', 'A');
    createMatrixInput('matrixB', 'B');
}

function createMatrixInput(containerId, matrixName) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    const grid = document.createElement('div');
    grid.className = 'matrix-input';
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = `repeat(${cols}, 60px)`;
    grid.style.gap = '5px';
    
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const input = document.createElement('input');
            input.type = 'number';
            input.step = 'any';
            input.value = Math.floor(Math.random() * 10) - 5;
            input.id = `${matrixName}_${i}_${j}`;
            input.style.width = '60px';
            input.style.height = '40px';
            input.style.textAlign = 'center';
            grid.appendChild(input);
        }
    }
    
    container.appendChild(grid);
}

function getMatrix(matrixName) {
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        const row = [];
        for (let j = 0; j < cols; j++) {
            const value = parseFloat(document.getElementById(`${matrixName}_${i}_${j}`).value) || 0;
            row.push(value);
        }
        matrix.push(row);
    }
    return matrix;
}

function displayMatrix(matrix, title = '') {
    let html = `<div class="result-matrix"><h4>${title}</h4>`;
    html += '<table border="1" style="border-collapse: collapse; margin: 10px 0;">';
    
    for (let i = 0; i < matrix.length; i++) {
        html += '<tr>';
        for (let j = 0; j < matrix[i].length; j++) {
            html += `<td style="padding: 8px 12px; text-align: center; min-width: 50px;">${matrix[i][j].toFixed(2)}</td>`;
        }
        html += '</tr>';
    }
    
    html += '</table></div>';
    return html;
}

// Matrix operations
function addMatrices(A, B) {
    const result = [];
    for (let i = 0; i < A.length; i++) {
        const row = [];
        for (let j = 0; j < A[i].length; j++) {
            row.push(A[i][j] + B[i][j]);
        }
        result.push(row);
    }
    return result;
}

function subtractMatrices(A, B) {
    const result = [];
    for (let i = 0; i < A.length; i++) {
        const row = [];
        for (let j = 0; j < A[i].length; j++) {
            row.push(A[i][j] - B[i][j]);
        }
        result.push(row);
    }
    return result;
}

function multiplyMatrices(A, B) {
    const result = [];
    for (let i = 0; i < A.length; i++) {
        const row = [];
        for (let j = 0; j < B[0].length; j++) {
            let sum = 0;
            for (let k = 0; k < B.length; k++) {
                sum += A[i][k] * B[k][j];
            }
            row.push(sum);
        }
        result.push(row);
    }
    return result;
}

function transposeMatrix(matrix) {
    const result = [];
    for (let i = 0; i < matrix[0].length; i++) {
        const row = [];
        for (let j = 0; j < matrix.length; j++) {
            row.push(matrix[j][i]);
        }
        result.push(row);
    }
    return result;
}

function determinant(matrix) {
    if (matrix.length !== matrix[0].length) return null;
    
    const n = matrix.length;
    if (n === 1) return matrix[0][0];
    if (n === 2) return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
    
    let det = 0;
    for (let i = 0; i < n; i++) {
        const subMatrix = [];
        for (let j = 1; j < n; j++) {
            const row = [];
            for (let k = 0; k < n; k++) {
                if (k !== i) row.push(matrix[j][k]);
            }
            subMatrix.push(row);
        }
        det += (i % 2 === 0 ? 1 : -1) * matrix[0][i] * determinant(subMatrix);
    }
    return det;
}

function performOperation(operation) {
    try {
        const resultDiv = document.getElementById('result');
        let result;
        let title = '';
        
        switch(operation) {
            case 'add':
                const A = getMatrix('A');
                const B = getMatrix('B');
                if (A.length !== B.length || A[0].length !== B[0].length) {
                    throw new Error('Matriks harus memiliki ukuran yang sama');
                }
                result = addMatrices(A, B);
                title = 'A + B =';
                break;
                
            case 'subtract':
                const A_sub = getMatrix('A');
                const B_sub = getMatrix('B');
                if (A_sub.length !== B_sub.length || A_sub[0].length !== B_sub[0].length) {
                    throw new Error('Matriks harus memiliki ukuran yang sama');
                }
                result = subtractMatrices(A_sub, B_sub);
                title = 'A - B =';
                break;
                
            case 'multiply':
                const A_mul = getMatrix('A');
                const B_mul = getMatrix('B');
                if (A_mul[0].length !== B_mul.length) {
                    throw new Error('Kolom A harus sama dengan baris B');
                }
                result = multiplyMatrices(A_mul, B_mul);
                title = 'A × B =';
                break;
                
            case 'transposeA':
                const A_t = getMatrix('A');
                result = transposeMatrix(A_t);
                title = 'Transpose A =';
                break;
                
            case 'transposeB':
                const B_t = getMatrix('B');
                result = transposeMatrix(B_t);
                title = 'Transpose B =';
                break;
                
            case 'determinantA':
                const A_det = getMatrix('A');
                if (A_det.length !== A_det[0].length) {
                    throw new Error('Matriks harus persegi');
                }
                const det = determinant(A_det);
                resultDiv.innerHTML = `<div class="success">Determinan A = ${det.toFixed(4)}</div>`;
                return;
                
            case 'determinantB':
                const B_det = getMatrix('B');
                if (B_det.length !== B_det[0].length) {
                    throw new Error('Matriks harus persegi');
                }
                const detB = determinant(B_det);
                resultDiv.innerHTML = `<div class="success">Determinan B = ${detB.toFixed(4)}</div>`;
                return;
                
            case 'inverseA':
                const A_inv = getMatrix('A');
                if (A_inv.length !== A_inv[0].length) {
                    throw new Error('Matriks harus persegi');
                }
                const detA = determinant(A_inv);
                if (Math.abs(detA) < 1e-10) {
                    throw new Error('Determinan nol, tidak memiliki invers');
                }
                // Simplified inverse for 2x2 matrices
                if (A_inv.length === 2) {
                    result = [
                        [A_inv[1][1]/detA, -A_inv[0][1]/detA],
                        [-A_inv[1][0]/detA, A_inv[0][0]/detA]
                    ];
                } else {
                    throw new Error('Invers untuk matriks > 2x2 belum diimplementasikan');
                }
                title = 'Invers A =';
                break;
                
            case 'inverseB':
                const B_inv = getMatrix('B');
                if (B_inv.length !== B_inv[0].length) {
                    throw new Error('Matriks harus persegi');
                }
                const detB_inv = determinant(B_inv);
                if (Math.abs(detB_inv) < 1e-10) {
                    throw new Error('Determinan nol, tidak memiliki invers');
                }
                if (B_inv.length === 2) {
                    result = [
                        [B_inv[1][1]/detB_inv, -B_inv[0][1]/detB_inv],
                        [-B_inv[1][0]/detB_inv, B_inv[0][0]/detB_inv]
                    ];
                } else {
                    throw new Error('Invers untuk matriks > 2x2 belum diimplementasikan');
                }
                title = 'Invers B =';
                break;
                
            default:
                throw new Error('Operasi tidak dikenal');
        }
        
        resultDiv.innerHTML = displayMatrix(result, title);
        
    } catch (error) {
        resultDiv.innerHTML = `<div class="error">Error: ${error.message}</div>`;
    }
}

function clearAll() {
    document.getElementById('result').innerHTML = '';
    createMatrices();
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    createMatrices();
});
