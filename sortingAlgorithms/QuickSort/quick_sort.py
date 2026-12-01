def quick_sort(storage: list[int], start: int, end: int):
    size = end - start
    
    if size < 1:
        return
    
    pivot = storage[start]
    left = start
    right = end
    
    while left < right:
        while left <= right and pivot >= storage[left]:
            left = left + 1
        
        while right >= left and pivot < storage[right]:
            right = right - 1
        
        if right < left :
            break
        
        storage[left], storage[right] = storage[right], storage[left]
    
    storage[start], storage[right] = storage[right], storage[start]
    
    quick_sort(storage, start, right - 1)
    quick_sort(storage, right + 1, end)


if __name__ == "__main__":
    storage = [4, 6, 2, 5, 7, 4, 9, 1, 3]

    print(f'before: {storage}')
    quick_sort(storage, 0, len(storage) - 1)
    print(f'after: {storage}')