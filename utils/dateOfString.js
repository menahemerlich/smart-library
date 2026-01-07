
export function dateOfString(date){
    const dateSTR = date.split("-")
    if (dateSTR[0].length === 2 && dateSTR[1].length === 2 && dateSTR[2].length === 4 &&
        dateSTR[0] > 0 && dateSTR[1] >0 && dateSTR[2] > 1900 &&
        dateSTR[0] <= 31 && dateSTR[1] <= 12 && dateSTR[2] <= 2026){
        return true
        
    }
    return false 
}

