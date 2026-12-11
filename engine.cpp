#include <iostream>
#include <string>
#include "set_operations.h"

vector<int> readUnique(int n) {
    vector<int> s;
    for (int i = 0; i < n; i++) {
        int num;
        if (!(cin >> num)) {
            break;
        }
        if (!contains(s, num)) {
            s.push_back(num);
        }
    }
    return s;
}

void printJsonArray(vector<int>& s) {
    cout << "[";
    int n = s.size();
    for (int i = 0; i < n; i++) {
        if (i > 0) {
            cout << ", ";
        }
        cout << s[i];
    }
    cout << "]";
}

int main() {
    string op;
    if (!(cin >> op)) {
        return 1;
    }

    int nA = 0;
    cin >> nA;
    vector<int> A = readUnique(nA);

    int nB = 0;
    cin >> nB;
    vector<int> B = readUnique(nB);

    vector<int> diffAB = setDifference(A, B);
    vector<int> inter = setIntersection(A, B);
    vector<int> diffBA = setDifference(B, A);

    cout << "{";
    cout << "\"op\":\"" << op << "\",";
    cout << "\"setA\":";
    printJsonArray(A);
    cout << ",\"cardA\":" << A.size() << ",";
    cout << "\"setB\":";
    printJsonArray(B);
    cout << ",\"cardB\":" << B.size() << ",";

    if (op == "union") {
        vector<int> res = setUnion(A, B);
        cout << "\"result\":";
        printJsonArray(res);
        cout << ",\"size\":" << res.size() << ",";
    } else if (op == "intersection") {
        cout << "\"result\":";
        printJsonArray(inter);
        cout << ",\"size\":" << inter.size() << ",";
        cout << "\"disjoint\":" << (inter.empty() ? "true" : "false") << ",";
    } else if (op == "difference") {
        cout << "\"diffAB\":";
        printJsonArray(diffAB);
        cout << ",\"diffBA\":";
        printJsonArray(diffBA);
        cout << ",";
    } else if (op == "complement") {
        int nU = 0;
        cin >> nU;
        vector<int> U = readUnique(nU);
        vector<int> compA = setComplement(U, A);
        vector<int> compB = setComplement(U, B);
        vector<int> unionAB = setUnion(A, B);
        vector<int> outside = setDifference(U, unionAB);

        cout << "\"setU\":";
        printJsonArray(U);
        cout << ",\"cardU\":" << U.size() << ",";
        cout << "\"compA\":";
        printJsonArray(compA);
        cout << ",\"compB\":";
        printJsonArray(compB);
        cout << ",\"outside\":";
        printJsonArray(outside);
        cout << ",";
    } else if (op == "membership") {
        int x = 0;
        cin >> x;
        cout << "\"x\":" << x << ",";
        cout << "\"inA\":" << (contains(A, x) ? "true" : "false") << ",";
        cout << "\"inB\":" << (contains(B, x) ? "true" : "false") << ",";
        cout << "\"inIntersection\":" << (contains(inter, x) ? "true" : "false") << ",";
    } else if (op == "compare") {
        cout << "\"equal\":" << (areEqual(A, B) ? "true" : "false") << ",";
        cout << "\"aSubsetB\":" << (isSubset(A, B) ? "true" : "false") << ",";
        cout << "\"bSubsetA\":" << (isSubset(B, A) ? "true" : "false") << ",";
        cout << "\"aProperSubsetB\":" << (isProperSubset(A, B) ? "true" : "false") << ",";
        cout << "\"bProperSubsetA\":" << (isProperSubset(B, A) ? "true" : "false") << ",";
    } else {
        cout << "\"error\":\"unknown_op\",";
    }

    cout << "\"venn\":{";
    cout << "\"onlyA\":";
    printJsonArray(diffAB);
    cout << ",\"both\":";
    printJsonArray(inter);
    cout << ",\"onlyB\":";
    printJsonArray(diffBA);
    cout << "}";

    cout << "}\n";
    return 0;
}
