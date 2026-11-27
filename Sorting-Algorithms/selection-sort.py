def selection_sort(nums):
    for i in range(len(nums)-1):
        mini = i
        for j in range(i+1, len(nums)):
            if nums[j] < nums[mini]:
                mini = j
        nums[i], nums[mini] = nums[mini], nums[i]
    return nums


print(selection_sort([10,2,30,5]))