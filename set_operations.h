#pragma once

#include <vector>

using namespace std;

bool contains(vector<int>& s, int value) {
    for (int num : s) {
        if (num == value) {
            return true;
        }
    }
    return false;
}

vector<int> setUnion(vector<int>& a, vector<int>& b) {
    vector<int> result = a;
    for (int num : b) {
        if (!contains(result, num)) {
            result.push_back(num);
        }
    }
    return result;
}

vector<int> setIntersection(vector<int>& a, vector<int>& b) {
    vector<int> result;
    for (int num : a) {
        if (contains(b, num)) {
            result.push_back(num);
        }
    }
    return result;
}

vector<int> setDifference(vector<int>& a, vector<int>& b) {
    vector<int> result;
    for (int num : a) {
        if (!contains(b, num)) {
            result.push_back(num);
        }
    }
    return result;
}

vector<int> setComplement(vector<int>& u, vector<int>& s) {
    return setDifference(u, s);
}

bool isSubset(vector<int>& a, vector<int>& b) {
    for (int num : a) {
        if (!contains(b, num)) {
            return false;
        }
    }
    return true;
}

bool areEqual(vector<int>& a, vector<int>& b) {
    return a.size() == b.size() && isSubset(a, b);
}

bool isProperSubset(vector<int>& a, vector<int>& b) {
    return a.size() < b.size() && isSubset(a, b);
}
